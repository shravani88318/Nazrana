import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Camera,
  Check,
  ImagePlus,
  Minus,
  Move,
  Plus,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ALBUM_COVER_OPTIONS,
  ALLOWED_PHOTO_EXTENSIONS,
  ALLOWED_PHOTO_TYPES,
  computeMemoriesFeeINR,
  MAX_MEMORY_PHOTOS,
  MAX_PHOTO_FILE_BYTES,
  PHOTO_PRINT_STYLES,
} from '../data/personalization';
import { formatINR } from '../lib/currency';
import {
  AlbumCoverId,
  MemoriesConfig,
  MemoryPhotoItem,
  PhotoPrintStyle,
} from '../types/hamper';

interface MemoriesPhotoStudioProps {
  value: MemoriesConfig;
  onChange: (next: MemoriesConfig) => void;
}

function validatePhotoFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  const hasValidExt = ALLOWED_PHOTO_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = !file.type || ALLOWED_PHOTO_TYPES.includes(file.type.toLowerCase());

  if (!hasValidExt || !hasValidMime) {
    return `"${file.name}" isn't supported. Please upload JPG, JPEG, PNG, or WEBP files.`;
  }
  if (file.size > MAX_PHOTO_FILE_BYTES) {
    const mb = (file.size / (1024 * 1024)).toFixed(1);
    return `"${file.name}" is ${mb} MB. Maximum file size is 5 MB per photo.`;
  }
  return null;
}

function readAndNormalizePhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Failed to read "${file.name}".`));
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => resolve(rawUrl);
      img.onload = () => {
        const maxSide = 960;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const scale = maxSide / Math.max(width, height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }
        try {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(rawUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } catch {
          resolve(rawUrl);
        }
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const MemoriesPhotoStudio: React.FC<MemoriesPhotoStudioProps> = ({
  value,
  onChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);
  const replaceTargetIdRef = useRef<string | null>(null);
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(
    value.photos[0]?.id ?? null
  );
  const [uploadError, setUploadError] = useState('');
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [albumSpreadView, setAlbumSpreadView] = useState<'cover' | 'inside'>('cover');

  const selectedPhoto = useMemo(() => {
    if (value.photos.length === 0) return null;
    return value.photos.find((p) => p.id === selectedPhotoId) || value.photos[0];
  }, [value.photos, selectedPhotoId]);

  const activeStyle = useMemo(
    () => PHOTO_PRINT_STYLES.find((s) => s.id === value.style) || PHOTO_PRINT_STYLES[0],
    [value.style]
  );

  const activeCover = useMemo(
    () =>
      ALBUM_COVER_OPTIONS.find((c) => c.id === value.albumCoverId) ||
      ALBUM_COVER_OPTIONS[0],
    [value.albumCoverId]
  );

  const totalFeeINR = useMemo(() => computeMemoriesFeeINR(value), [value]);

  const updatePhoto = (id: string, patch: Partial<MemoryPhotoItem>) => {
    onChange({
      ...value,
      photos: value.photos.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const handleIncomingFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploadError('');

    const remainingSlots = MAX_MEMORY_PHOTOS - value.photos.length;
    if (remainingSlots <= 0) {
      setUploadError(`Upload limit reached (${MAX_MEMORY_PHOTOS} photos max). Remove one to add another.`);
      return;
    }

    const files = Array.from(fileList);
    const errors: string[] = [];
    const added: MemoryPhotoItem[] = [];

    for (const file of files) {
      if (added.length >= remainingSlots) {
        errors.push(`Only ${MAX_MEMORY_PHOTOS} photos can be added per hamper.`);
        break;
      }
      const err = validatePhotoFile(file);
      if (err) {
        errors.push(err);
        continue;
      }
      try {
        const dataUrl = await readAndNormalizePhoto(file);
        added.push({
          id: `mem-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          mimeType: file.type || 'image/jpeg',
          sizeBytes: file.size,
          dataUrl,
          caption: '',
          zoom: 1,
          offsetX: 0,
          offsetY: 0,
          rotation: 0,
          quantity: 1,
        });
      } catch (e) {
        errors.push(e instanceof Error ? e.message : `Could not load "${file.name}".`);
      }
    }

    if (errors.length > 0) {
      setUploadError(errors[0]);
    }
    if (added.length > 0) {
      const nextPhotos = [...value.photos, ...added];
      onChange({
        ...value,
        enabled: true,
        photos: nextPhotos,
      });
      setSelectedPhotoId(added[0].id);
    }
  };

  const handleReplaceFile = async (fileList: FileList | null) => {
    const targetId = replaceTargetIdRef.current;
    replaceTargetIdRef.current = null;
    if (!targetId || !fileList || fileList.length === 0) return;

    const file = fileList[0];
    const err = validatePhotoFile(file);
    if (err) {
      setUploadError(err);
      return;
    }
    setUploadError('');
    try {
      const dataUrl = await readAndNormalizePhoto(file);
      updatePhoto(targetId, {
        name: file.name,
        mimeType: file.type || 'image/jpeg',
        sizeBytes: file.size,
        dataUrl,
        zoom: 1,
        offsetX: 0,
        offsetY: 0,
        rotation: 0,
      });
      setSelectedPhotoId(targetId);
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : `Could not load "${file.name}".`);
    }
  };

  const handleRemovePhoto = (id: string) => {
    const remaining = value.photos.filter((p) => p.id !== id);
    onChange({
      ...value,
      photos: remaining,
      enabled: remaining.length > 0 ? value.enabled : false,
    });
    if (selectedPhotoId === id) {
      setSelectedPhotoId(remaining[0]?.id ?? null);
    }
  };

  const handleCropPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!selectedPhoto) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: selectedPhoto.offsetX,
      originY: selectedPhoto.offsetY,
    };
  };

  const handleCropPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current || !selectedPhoto) return;
    const dx = (e.clientX - dragStateRef.current.startX) / 2.2;
    const dy = (e.clientY - dragStateRef.current.startY) / 2.2;
    const clamp = (n: number) => Math.max(-45, Math.min(45, Math.round(n)));
    updatePhoto(selectedPhoto.id, {
      offsetX: clamp(dragStateRef.current.originX + dx),
      offsetY: clamp(dragStateRef.current.originY + dy),
    });
  };

  const handleCropPointerUp = () => {
    dragStateRef.current = null;
  };

  const getPhotoTransform = (photo: MemoryPhotoItem) =>
    `translate(${photo.offsetX}%, ${photo.offsetY}%) scale(${photo.zoom}) rotate(${photo.rotation}deg)`;

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9DCCB]">
        <div>
          <h4 className="font-display text-2xl text-[#403027] flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#755B49]" aria-hidden="true" />
            <span>Add Your Memories</span>
          </h4>
          <p className="text-xs text-[#755B49] mt-0.5">
            Turn your favourite moments into little keepsakes.
          </p>
        </div>

        <label className="inline-flex items-center gap-2.5 text-xs font-medium text-[#403027] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={value.enabled}
            onChange={(e) => onChange({ ...value, enabled: e.target.checked })}
            className="accent-[#403027] w-4 h-4"
          />
          <span>Include printed memories</span>
          {value.enabled && totalFeeINR > 0 && (
            <span className="font-semibold text-[#755B49] tabular-nums">
              +{formatINR(totalFeeINR)}
            </span>
          )}
        </label>
      </div>

      {/* 1. Photo Print Styles */}
      <div>
        <p className="text-xs font-medium text-[#403027] mb-2.5">
          Choose Keepsake Print Style
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {PHOTO_PRINT_STYLES.map((style) => {
            const active = value.style === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() =>
                  onChange({ ...value, style: style.id as PhotoPrintStyle, enabled: value.photos.length > 0 || value.enabled })
                }
                className={`text-left p-3.5 rounded-xl border transition-all ${
                  active
                    ? 'bg-[#F8F3EC] border-[#403027] ring-1 ring-[#403027]/20'
                    : 'bg-white border-[#E9DCCB] hover:border-[#B5A394]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-[#403027]">
                    {style.name}
                  </span>
                  <span className="text-[11px] font-semibold text-[#755B49] tabular-nums shrink-0">
                    {formatINR(style.priceINR)}
                  </span>
                </div>
                <p className="text-[11px] text-[#755B49] leading-snug">
                  {style.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Album Cover & Title Options (when Mini Memory Album selected) */}
      {value.style === 'mini-album' && (
        <div className="rounded-xl bg-[#F8F3EC]/80 border border-[#E9DCCB] p-4 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#403027]">
            <BookOpen className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
            <span>Customise Mini Memory Album Cover</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="album-title-input"
                className="block text-xs font-medium text-[#403027] mb-1"
              >
                Album Title
              </label>
              <input
                id="album-title-input"
                type="text"
                maxLength={36}
                value={value.albumTitle}
                onChange={(e) => onChange({ ...value, albumTitle: e.target.value })}
                placeholder="e.g. Our Favourite Moments"
                className="w-full px-3 py-2 text-sm bg-white border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
              />
            </div>

            <div>
              <p className="text-xs font-medium text-[#403027] mb-1.5">Cover Design</p>
              <div className="grid grid-cols-2 gap-2">
                {ALBUM_COVER_OPTIONS.map((cover) => {
                  const active = cover.id === value.albumCoverId;
                  return (
                    <button
                      key={cover.id}
                      type="button"
                      onClick={() =>
                        onChange({ ...value, albumCoverId: cover.id as AlbumCoverId })
                      }
                      className={`inline-flex items-center gap-2 px-2.5 py-2 rounded-lg border text-[11px] transition-all ${
                        active
                          ? 'border-[#403027] bg-white font-semibold text-[#403027]'
                          : 'border-[#E9DCCB] bg-white/70 text-[#755B49] hover:border-[#B5A394]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-sm border shrink-0"
                        style={{
                          backgroundColor: cover.bgHex,
                          borderColor: cover.borderHex,
                        }}
                      />
                      <span className="truncate">{cover.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Upload Dropzone */}
      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          multiple
          onChange={(e) => {
            void handleIncomingFiles(e.target.files);
            e.target.value = '';
          }}
          className="hidden"
        />
        <input
          ref={replaceInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          onChange={(e) => {
            void handleReplaceFile(e.target.files);
            e.target.value = '';
          }}
          className="hidden"
        />

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingOver(true);
          }}
          onDragLeave={() => setIsDraggingOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDraggingOver(false);
            void handleIncomingFiles(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition-colors ${
            isDraggingOver
              ? 'border-[#403027] bg-[#E9DCCB]/45'
              : 'border-[#D9CCBA] bg-[#F8F3EC]/60 hover:border-[#755B49] hover:bg-[#F8F3EC]'
          }`}
        >
          <ImagePlus className="w-7 h-7 text-[#755B49] mx-auto mb-2" strokeWidth={1.6} />
          <p className="text-sm font-medium text-[#403027]">
            Click to upload or drag &amp; drop your photographs
          </p>
          <p className="text-[11px] text-[#755B49] mt-1 tabular-nums">
            JPG, JPEG, PNG, or WEBP · Up to {MAX_MEMORY_PHOTOS} photos · Max 5 MB each ({value.photos.length}/{MAX_MEMORY_PHOTOS} added)
          </p>
        </div>

        {uploadError && (
          <div className="mt-2.5 flex items-start gap-2 text-xs text-[#8E3B46] bg-[#FBF2F3] border border-[#E8CFD2] rounded-lg px-3 py-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{uploadError}</span>
          </div>
        )}
      </div>

      {/* 3. Uploaded Photo Strip & Interactive Editor + Live Keepsake Preview */}
      {value.photos.length > 0 && selectedPhoto && (
        <div className="space-y-6 pt-2">
          {/* Uploaded thumbnails */}
          <div className="flex flex-wrap items-center gap-2.5">
            {value.photos.map((photo, idx) => {
              const active = photo.id === selectedPhoto.id;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhotoId(photo.id)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    active
                      ? 'border-[#403027] ring-2 ring-[#403027]/20'
                      : 'border-[#E9DCCB] hover:border-[#B5A394]'
                  }`}
                  aria-label={`Edit photo ${idx + 1}: ${photo.name}`}
                >
                  <img
                    src={photo.dataUrl}
                    alt={photo.name}
                    className="w-full h-full object-cover"
                  />
                  {photo.quantity > 1 && (
                    <span className="absolute bottom-0.5 right-0.5 px-1 rounded bg-[#403027] text-[#F8F3EC] text-[9px] font-semibold tabular-nums">
                      ×{photo.quantity}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Crop / Zoom / Rotate / Caption Editor */}
            <div className="lg:col-span-6 bg-white border border-[#E9DCCB] rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#403027] truncate">
                    {selectedPhoto.name}
                  </p>
                  <p className="text-[11px] text-[#755B49] tabular-nums">
                    {formatBytes(selectedPhoto.sizeBytes)} · Drag photo to reposition
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      replaceTargetIdRef.current = selectedPhoto.id;
                      replaceInputRef.current?.click();
                    }}
                    title="Replace photo"
                    aria-label="Replace photo"
                    className="p-2 rounded-lg border border-[#E9DCCB] text-[#755B49] hover:text-[#403027] hover:bg-[#F8F3EC] transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(selectedPhoto.id)}
                    title="Remove photo"
                    aria-label="Remove photo"
                    className="p-2 rounded-lg border border-[#E9DCCB] text-[#755B49] hover:text-[#8E3B46] hover:bg-[#FBF2F3] transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Direct-manipulation crop frame */}
              <div
                onPointerDown={handleCropPointerDown}
                onPointerMove={handleCropPointerMove}
                onPointerUp={handleCropPointerUp}
                onPointerCancel={handleCropPointerUp}
                className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#EFE7DC] border border-[#E9DCCB] cursor-grab active:cursor-grabbing touch-none select-none"
              >
                <img
                  src={selectedPhoto.dataUrl}
                  alt={selectedPhoto.name}
                  draggable={false}
                  style={{ transform: getPhotoTransform(selectedPhoto) }}
                  className="w-full h-full object-cover transition-transform duration-75"
                />
                <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/50 text-white text-[10px] backdrop-blur-[2px]">
                  <Move className="w-3 h-3" aria-hidden="true" />
                  Drag to frame
                </span>
              </div>

              {/* Zoom + Rotate */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#755B49] mb-1">
                    <span>Zoom</span>
                    <span className="tabular-nums font-medium text-[#403027]">
                      {Math.round(selectedPhoto.zoom * 100)}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Zoom out"
                      onClick={() =>
                        updatePhoto(selectedPhoto.id, {
                          zoom: Math.max(1, Number((selectedPhoto.zoom - 0.1).toFixed(2))),
                        })
                      }
                      className="p-1.5 rounded-md border border-[#E9DCCB] text-[#755B49] hover:text-[#403027]"
                    >
                      <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <input
                      type="range"
                      min={1}
                      max={2.5}
                      step={0.05}
                      value={selectedPhoto.zoom}
                      onChange={(e) =>
                        updatePhoto(selectedPhoto.id, { zoom: Number(e.target.value) })
                      }
                      aria-label="Photo zoom"
                      className="flex-1 accent-[#403027]"
                    />
                    <button
                      type="button"
                      aria-label="Zoom in"
                      onClick={() =>
                        updatePhoto(selectedPhoto.id, {
                          zoom: Math.min(2.5, Number((selectedPhoto.zoom + 0.1).toFixed(2))),
                        })
                      }
                      className="p-1.5 rounded-md border border-[#E9DCCB] text-[#755B49] hover:text-[#403027]"
                    >
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#755B49] mb-1">
                    <span>Rotate</span>
                    <span className="tabular-nums font-medium text-[#403027]">
                      {selectedPhoto.rotation}°
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updatePhoto(selectedPhoto.id, {
                          rotation: (selectedPhoto.rotation - 90) % 360,
                        })
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 text-[11px] font-medium border border-[#E9DCCB] rounded-md text-[#403027] hover:bg-[#F8F3EC]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Left</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updatePhoto(selectedPhoto.id, {
                          rotation: (selectedPhoto.rotation + 90) % 360,
                        })
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 text-[11px] font-medium border border-[#E9DCCB] rounded-md text-[#403027] hover:bg-[#F8F3EC]"
                    >
                      <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Right</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updatePhoto(selectedPhoto.id, {
                          zoom: 1,
                          offsetX: 0,
                          offsetY: 0,
                          rotation: 0,
                        })
                      }
                      className="px-2.5 py-1.5 text-[11px] text-[#755B49] hover:text-[#403027] underline"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>

              {/* Caption + Print Quantity */}
              <div className="grid sm:grid-cols-3 gap-3 pt-2 border-t border-[#E9DCCB]/70">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="memory-caption-input"
                    className="block text-[11px] font-medium text-[#403027] mb-1"
                  >
                    Optional Caption
                  </label>
                  <input
                    id="memory-caption-input"
                    type="text"
                    maxLength={48}
                    value={selectedPhoto.caption}
                    onChange={(e) =>
                      updatePhoto(selectedPhoto.id, { caption: e.target.value })
                    }
                    placeholder="e.g. Goa sunset, 2026"
                    className="w-full px-3 py-1.5 text-xs bg-[#F8F3EC]/70 border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
                  />
                </div>

                <div>
                  <p className="text-[11px] font-medium text-[#403027] mb-1">Print Qty</p>
                  <div className="flex items-center justify-between border border-[#E9DCCB] rounded-lg bg-[#F8F3EC]/70">
                    <button
                      type="button"
                      aria-label="Decrease print quantity"
                      onClick={() =>
                        updatePhoto(selectedPhoto.id, {
                          quantity: Math.max(1, selectedPhoto.quantity - 1),
                        })
                      }
                      className="p-1.5 text-[#403027] hover:bg-[#E9DCCB]/60 rounded-l-lg"
                    >
                      <Minus className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <span className="text-xs font-semibold tabular-nums">
                      {selectedPhoto.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase print quantity"
                      onClick={() =>
                        updatePhoto(selectedPhoto.id, {
                          quantity: Math.min(10, selectedPhoto.quantity + 1),
                        })
                      }
                      className="p-1.5 text-[#403027] hover:bg-[#E9DCCB]/60 rounded-r-lg"
                    >
                      <Plus className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Keepsake Print Preview */}
            <div className="lg:col-span-6 rounded-2xl bg-[#EFE6DA]/60 border border-[#E9DCCB] p-5 flex flex-col justify-between min-h-[340px]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#403027]">
                  {activeStyle.name} Preview
                </p>
                {value.style === 'mini-album' && (
                  <div className="flex items-center gap-1 p-0.5 bg-white/80 rounded-md border border-[#E9DCCB]">
                    {(['cover', 'inside'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setAlbumSpreadView(tab)}
                        className={`px-2 py-1 text-[10px] font-medium rounded capitalize ${
                          albumSpreadView === tab
                            ? 'bg-[#403027] text-[#F8F3EC]'
                            : 'text-[#755B49]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* POLAROID PRINTS */}
              {value.style === 'polaroid' && (
                <div className="flex flex-wrap items-center justify-center gap-4 py-2">
                  {value.photos.slice(0, 4).map((photo, idx) => (
                    <div
                      key={photo.id}
                      onClick={() => setSelectedPhotoId(photo.id)}
                      className={`cursor-pointer bg-white p-2.5 pb-7 shadow-md border border-[#E9DCCB]/70 w-[132px] transition-transform hover:scale-105 ${
                        idx % 2 === 0 ? '-rotate-2' : 'rotate-2'
                      } ${photo.id === selectedPhoto.id ? 'ring-2 ring-[#403027]/35' : ''}`}
                    >
                      <div className="aspect-square overflow-hidden bg-[#F2EDE6]">
                        <img
                          src={photo.dataUrl}
                          alt={photo.name}
                          style={{ transform: getPhotoTransform(photo) }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="font-card-handwritten text-center text-sm text-[#403027] mt-2 truncate px-0.5 min-h-[20px]">
                        {photo.caption || 'Sweet memory'}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* PHOTO STRIPS */}
              {value.style === 'photo-strip' && (
                <div className="flex justify-center py-2">
                  <div className="bg-[#231E1B] px-3 py-4 rounded-sm shadow-lg w-[160px] flex flex-col gap-2.5 border border-[#3B332E]">
                    <div className="flex justify-between px-1">
                      {[0, 1, 2, 3].map((dot) => (
                        <span key={dot} className="w-2.5 h-1.5 rounded-[1px] bg-[#F8F3EC]/70" />
                      ))}
                    </div>
                    {value.photos.slice(0, 4).map((photo) => (
                      <div
                        key={photo.id}
                        onClick={() => setSelectedPhotoId(photo.id)}
                        className="cursor-pointer aspect-[4/3] overflow-hidden bg-white p-0.5"
                      >
                        <img
                          src={photo.dataUrl}
                          alt={photo.name}
                          style={{ transform: getPhotoTransform(photo) }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    <p className="text-center font-display text-[9px] tracking-[0.26em] text-[#E9DCCB] uppercase pt-1">
                      NAZRANA
                    </p>
                  </div>
                </div>
              )}

              {/* MINI PHOTO PRINTS */}
              {value.style === 'mini-prints' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 py-2">
                  {value.photos.slice(0, 6).map((photo) => (
                    <div
                      key={photo.id}
                      onClick={() => setSelectedPhotoId(photo.id)}
                      className={`cursor-pointer bg-white p-1.5 shadow-sm border border-[#E9DCCB] transition-transform hover:scale-105 ${
                        photo.id === selectedPhoto.id ? 'ring-2 ring-[#403027]/35' : ''
                      }`}
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-[#F2EDE6]">
                        <img
                          src={photo.dataUrl}
                          alt={photo.name}
                          style={{ transform: getPhotoTransform(photo) }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {photo.caption && (
                        <p className="text-[10px] text-center text-[#755B49] mt-1 truncate">
                          {photo.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* MINI MEMORY ALBUM */}
              {value.style === 'mini-album' && (
                <div className="flex justify-center py-2">
                  {albumSpreadView === 'cover' ? (
                    <div
                      className="w-[210px] aspect-[3/4] rounded-r-lg rounded-l-sm shadow-xl border-2 p-5 flex flex-col justify-between relative"
                      style={{
                        backgroundColor: activeCover.bgHex,
                        borderColor: activeCover.borderHex,
                        color: activeCover.textHex,
                      }}
                    >
                      {/* Spine accent */}
                      <div
                        className="absolute inset-y-0 left-0 w-3 border-r opacity-40"
                        style={{ borderColor: activeCover.accentHex }}
                      />
                      <span
                        className="text-[9px] uppercase tracking-[0.26em] text-center pl-2 opacity-80"
                        style={{ color: activeCover.accentHex }}
                      >
                        NAZRANA
                      </span>
                      <div className="pl-2 text-center space-y-3">
                        <div className="w-20 h-20 mx-auto rounded-md overflow-hidden border border-white/60 shadow-xs">
                          <img
                            src={selectedPhoto.dataUrl}
                            alt={selectedPhoto.name}
                            style={{ transform: getPhotoTransform(selectedPhoto) }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="font-display text-lg leading-snug break-words">
                          {value.albumTitle.trim() || 'Our Favourite Moments'}
                        </p>
                      </div>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-center pl-2 opacity-75">
                        {value.photos.length} Keepsake Photos
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-0 rounded-lg overflow-hidden shadow-xl border border-[#DFD2C2] max-w-sm w-full bg-[#FFFDFA]">
                      {value.photos.slice(0, 4).map((photo, idx) => (
                        <div
                          key={photo.id}
                          className={`p-3 ${idx % 2 === 0 ? 'border-r border-[#E9DCCB]' : ''} ${
                            idx < 2 ? 'border-b border-[#E9DCCB]' : ''
                          }`}
                        >
                          <div className="aspect-square overflow-hidden bg-[#F2EDE6]">
                            <img
                              src={photo.dataUrl}
                              alt={photo.name}
                              style={{ transform: getPhotoTransform(photo) }}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="font-card-handwritten text-xs text-center text-[#755B49] mt-1 truncate">
                            {photo.caption || `Page ${idx + 1}`}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-[#E9DCCB] flex items-center justify-between text-xs text-[#755B49]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
                  <span>
                    {value.photos.reduce((s, p) => s + p.quantity, 0)} print(s) queued
                  </span>
                </span>
                <span className="font-semibold text-[#403027] tabular-nums">
                  {totalFeeINR === 0 ? 'Toggle on to include' : formatINR(totalFeeINR)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
