import { useState, useEffect, useCallback } from 'react';
import { Property } from '../types';
import { fetchPropertiesApi } from '../api/property.api';
import { fetchFavouritesApi } from '../api/favorite.api';
import useAuth from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import PropertyCard from '../components/PropertyCard';
import Loader from '../components/Loader';

type FilterTab = 'all' | 'favourites';

const Dashboard = () => {
  const { user } = useAuth();

  const [properties, setProperties] = useState<Property[]>([]);
  // Store favourite state as a Set of propertyId strings for O(1) lookup
  const [favouriteIds, setFavouriteIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [props, favs] = await Promise.all([
        fetchPropertiesApi(),
        fetchFavouritesApi(),
      ]);
      setProperties(props);
      // Build the Set from the populated propertyId objects returned by the API
      setFavouriteIds(new Set(favs.map((f) => f.propertyId._id)));
    } catch {
      setError('Failed to load data. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Called by PropertyCard after a successful API toggle
  const handleFavouriteChange = (propertyId: string, added: boolean) => {
    setFavouriteIds((prev) => {
      const next = new Set(prev);
      if (added) {
        next.add(propertyId);
      } else {
        next.delete(propertyId);
      }
      return next;
    });
  };

  const displayedProperties =
    activeTab === 'favourites'
      ? properties.filter((p) => favouriteIds.has(p._id))
      : properties;

  return (
    <div className="min-h-screen bg-charcoal-950 font-body">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-28 pb-16">
        {/* Page header */}
        <div className="mb-10 animate-fade-up">
          <p className="text-xs uppercase tracking-widest text-gold-500 font-body mb-2">
            Welcome back
          </p>
          <h1 className="font-display text-4xl font-semibold text-stone-100 mb-1">
            {user?.name}
          </h1>
          <p className="text-stone-500 font-body text-sm">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              {user?.role}
            </span>
            <span className="mx-3 text-stone-700">·</span>
            <span>{favouriteIds.size} saved {favouriteIds.size === 1 ? 'property' : 'properties'}</span>
          </p>
        </div>

        {/* Filter tabs */}
        <div
          className="flex items-center gap-1 mb-8 bg-charcoal-800 border border-stone-800 rounded-xl p-1 w-fit animate-fade-up"
          style={{ animationDelay: '80ms', animationFillMode: 'forwards' }}
        >
          {(['all', 'favourites'] as FilterTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-xs uppercase tracking-widest font-body font-medium transition-all duration-200
                ${activeTab === tab
                  ? 'bg-gold-400 text-charcoal-950'
                  : 'text-stone-500 hover:text-stone-300'
                }`}
            >
              {tab === 'all' ? `All Properties (${properties.length})` : `Favourites (${favouriteIds.size})`}
            </button>
          ))}
        </div>

        {/* States */}
        {loading && <Loader />}

        {!loading && error && (
          <div className="flex items-center gap-3 bg-rose-400/10 border border-rose-400/20 rounded-xl px-6 py-5 animate-fade-in">
            <svg className="w-5 h-5 text-rose-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
            <p className="text-rose-400 text-sm font-body">{error}</p>
            <button
              onClick={loadData}
              className="ml-auto text-xs text-stone-400 hover:text-gold-400 underline underline-offset-2 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && displayedProperties.length === 0 && (
          <div className="text-center py-24 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-charcoal-800 border border-stone-800 flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <p className="font-display text-xl text-stone-400 mb-2">
              {activeTab === 'favourites' ? 'No favourites yet' : 'No properties found'}
            </p>
            <p className="text-stone-600 text-sm font-body">
              {activeTab === 'favourites'
                ? 'Browse all properties and add some to your favourites.'
                : 'Check back soon for new listings.'}
            </p>
            {activeTab === 'favourites' && (
              <button
                onClick={() => setActiveTab('all')}
                className="mt-5 text-xs text-gold-400 hover:text-gold-300 uppercase tracking-widest underline underline-offset-2 transition-colors font-body"
              >
                View all properties
              </button>
            )}
          </div>
        )}

        {!loading && !error && displayedProperties.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {displayedProperties.map((property, index) => (
              <PropertyCard
                key={property._id}
                property={property}
                isFavourited={favouriteIds.has(property._id)}
                onFavouriteChange={handleFavouriteChange}
                animationDelay={index * 60}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;