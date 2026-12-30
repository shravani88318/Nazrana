import React from 'react';
import { ArrowLeft, ArrowRight, Gift } from 'lucide-react';
import { CURATED_COLLECTIONS } from '../data/curatedCollections';
import { CuratedCollectionSlug } from '../types/hamper';
import { SafeImage } from './SafeImage';

interface CollectionsLandingPageProps {
  onSelectCollection: (slug: CuratedCollectionSlug) => void;
  onBackHome: () => void;
  onGoToBuilder: () => void;
}

export const CollectionsLandingPage: React.FC<CollectionsLandingPageProps> = ({
  onSelectCollection,
  onBackHome,
  onGoToBuilder,
}) => {
  return (
    <section className="bg-[#F8F3EC] min-h-[75vh] py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
        {/* Top Navigation & Editorial Header */}
        <div className="space-y-5">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#755B49] hover:text-[#403027] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E9DCCB] pb-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#755B49] font-medium">
                Curated Gifting Worlds
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-[#403027] leading-[1.08] tracking-tight [text-wrap:balance]">
                Collections
              </h1>
              <p className="text-sm sm:text-base text-[#755B49] leading-relaxed">
                Six thoughtfully composed worlds of gifting—each styled with calm textures, meaningful keepsakes, and warm ribbon-wrapped presentation.
              </p>
            </div>

            <button
              type="button"
              onClick={onGoToBuilder}
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#403027] bg-white border border-[#E9DCCB] rounded-lg hover:border-[#B5A394] hover:bg-[#F3ECE2] transition-colors whitespace-nowrap shrink-0"
            >
              <Gift className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
              <span>Build Your Own Hamper</span>
            </button>
          </div>
        </div>

        {/* 6 Curated Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {CURATED_COLLECTIONS.map((col) => (
            <article
              key={col.slug}
              className="group flex flex-col bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9B7B0] hover:shadow-[0_14px_32px_-16px_rgba(64,48,39,0.22)]"
            >
              <button
                type="button"
                onClick={() => onSelectCollection(col.slug)}
                aria-label={`Explore ${col.name} collection`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DD] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#755B49]"
              >
                <SafeImage
                  src={col.image}
                  alt={`${col.name} — ${col.category}`}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2A1F18]/25 to-transparent"
                  aria-hidden="true"
                />
              </button>

              <div className="flex-1 flex flex-col p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#755B49]">
                    <span className="truncate">{col.category}</span>
                    <span className="shrink-0 tabular-nums text-[#B5A394]">
                      {col.productIds.length} gifts
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-[26px] text-[#403027] leading-tight">
                    <button
                      type="button"
                      onClick={() => onSelectCollection(col.slug)}
                      className="text-left hover:text-[#755B49] transition-colors"
                    >
                      {col.name}
                    </button>
                  </h2>

                  {col.tagline && (
                    <p className="font-display italic text-sm text-[#755B49]">
                      &ldquo;{col.tagline}&rdquo;
                    </p>
                  )}

                  <p className="text-sm text-[#755B49] leading-relaxed line-clamp-3">
                    {col.shortDescription}
                  </p>
                </div>

                <div className="pt-2 mt-auto">
                  <button
                    type="button"
                    onClick={() => onSelectCollection(col.slug)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#755B49]"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Calm Custom Curation Footer Strip */}
        <div className="border-t border-[#E9DCCB] pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <h3 className="font-display text-2xl text-[#403027]">
              Looking for something uniquely personal?
            </h3>
            <p className="text-sm text-[#755B49]">
              Pair any keepsake box with handwritten cards, printed photographs, and wax-sealed wrapping.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToBuilder}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#403027] bg-[#E9DCCB] rounded-lg hover:bg-[#D9B7B0] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start Customising</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
