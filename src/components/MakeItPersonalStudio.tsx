import React, { useState } from 'react';
import { Camera, MailOpen, Sparkles } from 'lucide-react';
import {
  computeMemoriesFeeINR,
  GREETING_CARD_DESIGNS,
  PHOTO_PRINT_STYLES,
} from '../data/personalization';
import { formatINR } from '../lib/currency';
import { PersonalizationConfig } from '../types/hamper';
import { GreetingCardDesigner } from './GreetingCardDesigner';
import { MemoriesPhotoStudio } from './MemoriesPhotoStudio';

interface MakeItPersonalStudioProps {
  value: PersonalizationConfig;
  onChange: (next: PersonalizationConfig) => void;
  occasion?: string;
  compact?: boolean;
  initialTab?: 'card' | 'memories';
  tabToken?: number;
}

export const MakeItPersonalStudio: React.FC<MakeItPersonalStudioProps> = ({
  value,
  onChange,
  occasion = '',
  compact = false,
  initialTab = 'card',
  tabToken = 0,
}) => {
  const [activeTab, setActiveTab] = useState<'card' | 'memories'>(initialTab);

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, tabToken]);

  const cardDesign =
    GREETING_CARD_DESIGNS.find((d) => d.id === value.card.designId) ||
    GREETING_CARD_DESIGNS[0];
  const memoriesFee = computeMemoriesFeeINR(value.memories);
  const printStyle = PHOTO_PRINT_STYLES.find((s) => s.id === value.memories.style);

  return (
    <div className={compact ? 'space-y-4' : 'space-y-5'}>
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#755B49] font-medium mb-1 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
            <span>Make It Personal</span>
          </p>
          <h3 className={`font-display text-[#403027] ${compact ? 'text-2xl' : 'text-2xl sm:text-3xl'}`}>
            Greeting Card &amp; Keepsake Memories
          </h3>
          <p className="text-xs text-[#755B49] mt-0.5">
            Design a printed card with live preview and attach your favourite photographs inside the hamper.
          </p>
        </div>

        {/* Summary readout */}
        <div className="text-[11px] text-[#755B49] shrink-0">
          <span className="font-medium text-[#403027]">{cardDesign.name}</span>
          {value.memories.enabled && value.memories.photos.length > 0 && (
            <>
              <span aria-hidden="true"> · </span>
              <span>
                {printStyle?.name} (+{formatINR(memoriesFee)})
              </span>
            </>
          )}
        </div>
      </div>

      {/* Segmented Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#F8F3EC] border border-[#E9DCCB] rounded-xl">
        <button
          type="button"
          onClick={() => setActiveTab('card')}
          className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'card'
              ? 'bg-white text-[#403027] shadow-xs border border-[#E9DCCB]/70'
              : 'text-[#755B49] hover:text-[#403027]'
          }`}
        >
          <MailOpen className="w-4 h-4" aria-hidden="true" />
          <span>Greeting Card (Free)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('memories')}
          className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
            activeTab === 'memories'
              ? 'bg-white text-[#403027] shadow-xs border border-[#E9DCCB]/70'
              : 'text-[#755B49] hover:text-[#403027]'
          }`}
        >
          <Camera className="w-4 h-4" aria-hidden="true" />
          <span>
            Add Your Memories
            {value.memories.photos.length > 0 ? ` (${value.memories.photos.length})` : ''}
          </span>
        </button>
      </div>

      {/* Active Studio */}
      <div>
        {activeTab === 'card' ? (
          <GreetingCardDesigner
            value={value.card}
            onChange={(card) => onChange({ ...value, card })}
            occasion={occasion}
          />
        ) : (
          <MemoriesPhotoStudio
            value={value.memories}
            onChange={(memories) => onChange({ ...value, memories })}
          />
        )}
      </div>
    </div>
  );
};
