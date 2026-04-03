import { useState } from 'react';
import { Property } from '../types';
import { addFavouriteApi, removeFavouriteApi } from '../api/favorite.api';

interface PropertyCardProps {
  property: Property;
  isFavourited: boolean;
  onFavouriteChange: (propertyId: string, added: boolean) => void;
  animationDelay?: number;
}

const typeColors: Record<string, string> = {
  penthouse: 'text-gold-400 border-gold-400/30 bg-gold-400/10',
  villa:     'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
  house:     'text-sky-400 border-sky-400/30 bg-sky-400/10',
  apartment: 'text-violet-400 border-violet-400/30 bg-violet-400/10',
  studio:    'text-rose-400 border-rose-400/30 bg-rose-400/10',
};

const PropertyCard = ({ property, isFavourited, onFavouriteChange, animationDelay = 0 }: PropertyCardProps) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const typeClass = property.type ? (typeColors[property.type] ?? 'text-stone-400 border-stone-600 bg-stone-800') : '';

  const handleToggle = async () => {
    setBusy(true);
    setError(null);
    try {
      if (isFavourited) {
        await removeFavouriteApi(property._id);
        onFavouriteChange(property._id, false);
      } else {
        await addFavouriteApi(property._id);
        onFavouriteChange(property._id, true);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.';
      setError(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article
      className="opacity-0 animate-fade-up bg-charcoal-800 border border-stone-800 rounded-xl overflow-hidden
                 hover:border-stone-600 transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 flex flex-col"
      style={{ animationDelay: `${animationDelay}ms`, animationFillMode: 'forwards' }}
    >
      {/* Decorative header strip */}
      <div className="h-1 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 opacity-60" />

      <div className="p-6 flex flex-col flex-1">
        {/* Type badge */}
        {property.type && (
          <span className={`self-start text-[10px] font-body font-medium tracking-[0.15em] uppercase px-2.5 py-1 rounded-full border mb-4 ${typeClass}`}>
            {property.type}
          </span>
        )}

        {/* Title */}
        <h3 className="font-display text-lg font-semibold text-stone-100 leading-snug mb-1">
          {property.title}
        </h3>

        {/* Location */}
        <p className="text-sm text-stone-500 font-body mb-4 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-stone-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.location}
        </p>

        {/* Stats row */}
        <div className="flex items-center gap-4 text-xs text-stone-500 font-body mb-5">
          {property.bedrooms !== undefined && (
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              {property.bedrooms} bed
            </span>
          )}
          {property.bathrooms !== undefined && (
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 9a3 3 0 106 0M8 9H5a2 2 0 00-2 2v6a2 2 0 002 2h14a2 2 0 002-2v-6a2 2 0 00-2-2h-3M8 9V7a4 4 0 018 0v2" />
              </svg>
              {property.bathrooms} bath
            </span>
          )}
        </div>

        {/* Price */}
        {property.price !== undefined && (
          <p className="font-display text-2xl font-semibold text-gold-400 mb-5 mt-auto">
            ${property.price.toLocaleString()}
          </p>
        )}

        {/* Error */}
        {error && (
          <p className="text-xs text-rose-400 font-body mb-3 bg-rose-400/10 border border-rose-400/20 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {/* Favourite button */}
        <button
          onClick={handleToggle}
          disabled={busy}
          className={`w-full py-2.5 px-4 rounded-lg text-sm font-body font-medium tracking-wide transition-all duration-200
            ${busy ? 'opacity-50 cursor-not-allowed' : ''}
            ${isFavourited
              ? 'bg-stone-800 border border-stone-700 text-stone-300 hover:border-rose-500/50 hover:text-rose-400 hover:bg-rose-400/5'
              : 'bg-gold-400 text-charcoal-950 hover:bg-gold-300'
            }`}
        >
          {busy ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-3.5 h-3.5 border border-current border-t-transparent rounded-full animate-spin" />
              {isFavourited ? 'Removing…' : 'Adding…'}
            </span>
          ) : isFavourited ? (
            '✕ Remove Favourite'
          ) : (
            '♡ Add to Favourites'
          )}
        </button>
      </div>
    </article>
  );
};

export default PropertyCard;