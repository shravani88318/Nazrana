import React, { useMemo, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  Eye,
  Italic,
  Loader2,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  CARD_FONT_OPTIONS,
  CARD_MESSAGE_MAX_CHARS,
  CARD_TEXT_COLORS,
  GREETING_CARD_DESIGNS,
  MESSAGE_TONES,
} from '../data/personalization';
import {
  CardFontSize,
  CardFontStyle,
  CardTextAlign,
  GreetingCardConfig,
  MessageTone,
} from '../types/hamper';
import { GreetingCardCover } from './GreetingCardCover';

interface GreetingCardDesignerProps {
  value: GreetingCardConfig;
  onChange: (next: GreetingCardConfig) => void;
  occasion?: string;
}

type PreviewMode = 'open' | 'front' | 'inside';

export const GreetingCardDesigner: React.FC<GreetingCardDesignerProps> = ({
  value,
  onChange,
  occasion = '',
}) => {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('open');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const selectedDesign = useMemo(
    () =>
      GREETING_CARD_DESIGNS.find((d) => d.id === value.designId) ||
      GREETING_CARD_DESIGNS[0],
    [value.designId]
  );

  const selectedFont = useMemo(
    () => CARD_FONT_OPTIONS.find((f) => f.id === value.fontFamily) || CARD_FONT_OPTIONS[2],
    [value.fontFamily]
  );

  const charsUsed = value.message.length;
  const remaining = CARD_MESSAGE_MAX_CHARS - charsUsed;

  const update = (patch: Partial<GreetingCardConfig>) => {
    onChange({ ...value, ...patch });
  };

  const handleSuggestMessages = async () => {
    setAiLoading(true);
    setAiError('');
    setAiSuggestions([]);
    try {
      const response = await fetch('/api/suggest-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tone: value.tone,
          recipientName: value.recipientName.trim(),
          senderName: value.senderName.trim(),
          occasion,
          currentDraft: value.message.trim(),
        }),
      });
      const data = (await response.json()) as { suggestions?: string[]; error?: string };
      if (!response.ok || !Array.isArray(data.suggestions) || data.suggestions.length === 0) {
        setAiError(
          data.error || 'Could not generate suggestions right now. Please try again.'
        );
        return;
      }
      setAiSuggestions(data.suggestions.slice(0, 3));
    } catch {
      setAiError('Unable to reach the message assistant. Please try again shortly.');
    } finally {
      setAiLoading(false);
    }
  };

  const messageStyleClass =
    value.fontStyle === 'italic'
      ? 'italic'
      : value.fontStyle === 'bold'
      ? 'font-semibold'
      : 'font-normal';

  const alignClass =
    value.textAlign === 'left'
      ? 'text-left'
      : value.textAlign === 'right'
      ? 'text-right'
      : 'text-center';

  const renderInsideFace = (compactHeight = false) => (
    <div
      className={`relative flex flex-col justify-between p-5 sm:p-7 border shadow-inner transition-colors ${
        compactHeight ? 'min-h-[260px]' : 'min-h-[300px] sm:min-h-[340px]'
      }`}
      style={{
        backgroundColor: selectedDesign.insideBgHex,
        borderColor: selectedDesign.borderHex,
      }}
    >
      {/* Subtle stationery corner ornament */}
      <div
        className="absolute inset-2.5 border pointer-events-none opacity-45"
        style={{ borderColor: selectedDesign.borderHex }}
      />

      <div className="relative z-10 flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-[#9A8574]">
        <span>{selectedDesign.name}</span>
        <span>NAZRANA</span>
      </div>

      <div className={`relative z-10 my-auto py-4 space-y-2.5 ${alignClass}`}>
        {value.recipientName.trim() && (
          <p
            className={`${selectedFont.className} text-sm sm:text-base opacity-85`}
            style={{ color: value.textColor }}
          >
            Dear {value.recipientName.trim()},
          </p>
        )}

        <p
          className={`${selectedFont.className} ${selectedFont.sizeClasses[value.fontSize]} ${messageStyleClass} break-words whitespace-pre-wrap transition-all`}
          style={{ color: value.textColor }}
        >
          {value.message.trim() ||
            'Your heartfelt words will appear here just like they will be printed inside your NAZRANA card.'}
        </p>

        {value.senderName.trim() && (
          <p
            className={`${selectedFont.className} text-sm sm:text-base opacity-90 pt-2`}
            style={{ color: value.textColor }}
          >
            — With warmth, {value.senderName.trim()}
          </p>
        )}
      </div>

      <div className="relative z-10 text-center pt-2 border-t border-black/5">
        <p className="text-[9px] uppercase tracking-[0.2em] text-[#8E7A6A] font-display">
          NAZRANA · <span className="font-devanagari" lang="hi">नज़राना</span>
        </p>
        <p className="font-display italic text-[10px] text-[#A28E7E]">
          A Feeling, Beautifully Wrapped.
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Live Printed Greeting Card Preview */}
      <div className="rounded-2xl bg-[#EFE6DA]/60 border border-[#E9DCCB] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#403027]">
              Live Printed Card Preview
            </h4>
          </div>

          <div className="flex items-center gap-1 p-1 bg-white/80 rounded-lg border border-[#E9DCCB]">
            {(
              [
                { id: 'open', label: 'Open Card' },
                { id: 'front', label: 'Front Cover' },
                { id: 'inside', label: 'Inside' },
              ] as { id: PreviewMode; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPreviewMode(tab.id)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                  previewMode === tab.id
                    ? 'bg-[#403027] text-[#F8F3EC]'
                    : 'text-[#755B49] hover:text-[#403027]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {previewMode === 'open' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 rounded-xl overflow-hidden shadow-lg max-w-2xl mx-auto border border-[#DFD2C2]">
            <GreetingCardCover
              design={selectedDesign}
              recipientName={value.recipientName}
              className="aspect-[3/4] sm:aspect-auto sm:min-h-[300px]"
            />
            {renderInsideFace(true)}
          </div>
        ) : previewMode === 'front' ? (
          <div className="max-w-[290px] mx-auto rounded-xl overflow-hidden shadow-lg border border-[#DFD2C2]">
            <GreetingCardCover
              design={selectedDesign}
              recipientName={value.recipientName}
              className="aspect-[3/4]"
            />
          </div>
        ) : (
          <div className="max-w-md mx-auto rounded-xl overflow-hidden shadow-lg">
            {renderInsideFace(false)}
          </div>
        )}
      </div>

      {/* 1. Card Design Gallery (10 Designs) */}
      <div>
        <div className="flex items-baseline justify-between gap-2 mb-2.5">
          <h4 className="text-xs font-semibold text-[#403027]">
            Choose Greeting Card Design (10 Styles)
          </h4>
          <span className="text-[11px] text-[#755B49]">Selected: {selectedDesign.name}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {GREETING_CARD_DESIGNS.map((design) => {
            const active = design.id === value.designId;
            return (
              <button
                key={design.id}
                type="button"
                onClick={() =>
                  update({
                    designId: design.id,
                    textColor:
                      value.textColor === selectedDesign.textDefaultHex
                        ? design.textDefaultHex
                        : value.textColor,
                  })
                }
                className={`group text-left rounded-xl overflow-hidden border transition-all bg-white ${
                  active
                    ? 'border-[#403027] ring-2 ring-[#403027]/20 shadow-sm'
                    : 'border-[#E9DCCB] hover:border-[#B5A394]'
                }`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#F8F3EC]">
                  <GreetingCardCover
                    design={design}
                    compact
                    className="w-full h-full transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  {active && (
                    <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#403027] text-[#F8F3EC] flex items-center justify-center shadow-xs">
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                  )}
                </div>
                <div className="px-2 py-1.5">
                  <p className="text-[11px] font-medium text-[#403027] truncate">
                    {design.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Names, Tone, Message & AI Assistant */}
      <div className="space-y-4 pt-4 border-t border-[#E9DCCB]">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="card-recipient-name" className="block text-xs font-medium text-[#403027] mb-1">
              Recipient Name (optional)
            </label>
            <input
              id="card-recipient-name"
              type="text"
              maxLength={60}
              value={value.recipientName}
              onChange={(e) => update({ recipientName: e.target.value })}
              placeholder="e.g. Ananya"
              className="w-full px-3.5 py-2 text-sm bg-[#F8F3EC]/70 border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
            />
          </div>
          <div>
            <label htmlFor="card-sender-name" className="block text-xs font-medium text-[#403027] mb-1">
              Sender Name (optional)
            </label>
            <input
              id="card-sender-name"
              type="text"
              maxLength={60}
              value={value.senderName}
              onChange={(e) => update({ senderName: e.target.value })}
              placeholder="e.g. Aarav"
              className="w-full px-3.5 py-2 text-sm bg-[#F8F3EC]/70 border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
            />
          </div>
        </div>

        {/* Message Tone Selector */}
        <div>
          <p className="text-xs font-medium text-[#403027] mb-2">
            Message Tone
          </p>
          <div className="flex flex-wrap gap-1.5">
            {MESSAGE_TONES.map((tone: MessageTone) => {
              const active = value.tone === tone;
              return (
                <button
                  key={tone}
                  type="button"
                  onClick={() => update({ tone })}
                  className={`px-3 py-1.5 text-[11px] font-medium rounded-md border transition-colors ${
                    active
                      ? 'bg-[#403027] text-[#F8F3EC] border-[#403027]'
                      : 'bg-white text-[#755B49] border-[#E9DCCB] hover:border-[#B5A394] hover:text-[#403027]'
                  }`}
                >
                  {tone}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message Textarea + Live Character Counter + AI Assistant */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label htmlFor="card-message-input" className="text-xs font-medium text-[#403027]">
              Personalised Card Message
            </label>
            <div className="flex items-center gap-3">
              <span
                className={`text-[11px] tabular-nums font-medium ${
                  remaining <= 20 ? 'text-[#8E3B46]' : 'text-[#755B49]'
                }`}
              >
                {charsUsed} / {CARD_MESSAGE_MAX_CHARS} characters
              </span>
              <button
                type="button"
                disabled={aiLoading}
                onClick={handleSuggestMessages}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium bg-[#E9DCCB]/70 border border-[#D4C2AC] text-[#403027] rounded-md hover:bg-[#E9DCCB] disabled:opacity-60 transition-colors"
              >
                {aiLoading ? (
                  <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                ) : (
                  <Wand2 className="w-3 h-3 text-[#755B49]" aria-hidden="true" />
                )}
                <span>{aiLoading ? 'Writing...' : 'AI Message Assistant'}</span>
              </button>
            </div>
          </div>

          <textarea
            id="card-message-input"
            rows={3}
            maxLength={CARD_MESSAGE_MAX_CHARS}
            value={value.message}
            onChange={(e) =>
              update({ message: e.target.value.slice(0, CARD_MESSAGE_MAX_CHARS) })
            }
            placeholder="Write a personal note from the heart, or tap AI Message Assistant for tailored ideas..."
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F3EC]/70 border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49] resize-none"
          />

          {aiError && (
            <p className="mt-2 text-xs text-[#8E3B46] bg-[#FBF2F3] border border-[#E8CFD2] rounded-lg px-3 py-2">
              {aiError}
            </p>
          )}

          {aiSuggestions.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="text-[11px] font-medium text-[#755B49] flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                <span>Tap any {value.tone.toLowerCase()} suggestion to use it:</span>
              </p>
              <div className="grid gap-2">
                {aiSuggestions.map((suggestion, idx) => (
                  <button
                    key={`${idx}-${suggestion.slice(0, 12)}`}
                    type="button"
                    onClick={() =>
                      update({ message: suggestion.slice(0, CARD_MESSAGE_MAX_CHARS) })
                    }
                    className="text-left p-3 rounded-lg bg-white border border-[#E9DCCB] hover:border-[#755B49] hover:bg-[#F8F3EC]/50 transition-colors text-xs text-[#403027] leading-relaxed"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. Font Customisation */}
      <div className="space-y-4 pt-4 border-t border-[#E9DCCB]">
        <div>
          <p className="text-xs font-medium text-[#403027] mb-2">Card Font</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {CARD_FONT_OPTIONS.map((font) => {
              const active = font.id === value.fontFamily;
              return (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => update({ fontFamily: font.id })}
                  className={`px-2.5 py-2 rounded-lg border text-center transition-colors ${
                    active
                      ? 'bg-[#403027] text-[#F8F3EC] border-[#403027]'
                      : 'bg-white text-[#403027] border-[#E9DCCB] hover:border-[#B5A394]'
                  }`}
                >
                  <span className={`block text-base leading-tight ${font.className}`}>
                    {font.sample}
                  </span>
                  <span
                    className={`block text-[10px] mt-0.5 truncate ${
                      active ? 'text-[#E9DCCB]' : 'text-[#755B49]'
                    }`}
                  >
                    {font.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {/* Style */}
          <div>
            <p className="text-xs font-medium text-[#403027] mb-1.5">Font Style</p>
            <div className="flex items-center gap-1 p-1 bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg">
              {(
                [
                  { id: 'regular', label: 'Regular', icon: null },
                  { id: 'italic', label: 'Italic', icon: Italic },
                  { id: 'bold', label: 'Bold', icon: Bold },
                ] as { id: CardFontStyle; label: string; icon: React.ElementType | null }[]
              ).map((opt) => {
                const Icon = opt.icon;
                const active = value.fontStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => update({ fontStyle: opt.id })}
                    className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 text-[11px] font-medium rounded-md transition-colors ${
                      active
                        ? 'bg-white text-[#403027] shadow-xs'
                        : 'text-[#755B49] hover:text-[#403027]'
                    }`}
                  >
                    {Icon && <Icon className="w-3 h-3" aria-hidden="true" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size */}
          <div>
            <p className="text-xs font-medium text-[#403027] mb-1.5">Font Size</p>
            <div className="flex items-center gap-1 p-1 bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg">
              {(
                [
                  { id: 'sm', label: 'Small' },
                  { id: 'md', label: 'Medium' },
                  { id: 'lg', label: 'Large' },
                ] as { id: CardFontSize; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => update({ fontSize: opt.id })}
                  className={`flex-1 py-1.5 text-[11px] font-medium rounded-md transition-colors ${
                    value.fontSize === opt.id
                      ? 'bg-white text-[#403027] shadow-xs'
                      : 'text-[#755B49] hover:text-[#403027]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Alignment */}
          <div>
            <p className="text-xs font-medium text-[#403027] mb-1.5">Alignment</p>
            <div className="flex items-center gap-1 p-1 bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg">
              {(
                [
                  { id: 'left', label: 'Align left', icon: AlignLeft },
                  { id: 'center', label: 'Align center', icon: AlignCenter },
                  { id: 'right', label: 'Align right', icon: AlignRight },
                ] as { id: CardTextAlign; label: string; icon: React.ElementType }[]
              ).map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-label={opt.label}
                    onClick={() => update({ textAlign: opt.id })}
                    className={`flex-1 inline-flex items-center justify-center py-1.5 rounded-md transition-colors ${
                      value.textAlign === opt.id
                        ? 'bg-white text-[#403027] shadow-xs'
                        : 'text-[#755B49] hover:text-[#403027]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ink Colour */}
        <div>
          <p className="text-xs font-medium text-[#403027] mb-2">Ink Colour</p>
          <div className="flex flex-wrap items-center gap-2.5">
            {CARD_TEXT_COLORS.map((ink) => {
              const active = value.textColor.toLowerCase() === ink.hex.toLowerCase();
              return (
                <button
                  key={ink.hex}
                  type="button"
                  onClick={() => update({ textColor: ink.hex })}
                  title={ink.name}
                  aria-label={ink.name}
                  className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-[11px] transition-all ${
                    active
                      ? 'border-[#403027] bg-[#F8F3EC] text-[#403027] font-medium'
                      : 'border-[#E9DCCB] bg-white text-[#755B49] hover:border-[#B5A394]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: ink.hex }}
                  />
                  <span>{ink.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
