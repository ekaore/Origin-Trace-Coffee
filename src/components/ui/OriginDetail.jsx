import { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

function OriginDetail({ origin }) {
  const { t } = useLanguage();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="origin-detail visible">
      <div className="grid lg:grid-cols-2 gap-12 items-start">

        {/* Left: Image */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden bg-cream grain-overlay">
            {!imgError ? (
              <>
                {!imgLoaded && <div className="absolute inset-0 img-skeleton" />}
                <img
                  src={origin.img}
                  alt={origin.name}
                  loading="lazy"
                  className="coffee-img absolute inset-0 w-full h-full object-cover"
                  style={{ zIndex: 1 }}
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgError(true)}
                />
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 1 }}>
                <p className="font-display text-soil/30 text-3xl text-center px-6">{origin.name}</p>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent z-10">
              <p className="handwritten text-white/90">{origin.region}</p>
              <p className="text-white/70 text-xs mt-1">{origin.farm}</p>
            </div>
          </div>
          <div className="absolute -bottom-3 -right-3 w-20 h-20 border border-border/50 pointer-events-none" />
        </div>

        {/* Right: Info */}
        <div className="space-y-8">
          <div>
            <h3 className="font-display text-3xl text-soil mb-3">{origin.name}</h3>
            <p className="text-muted leading-relaxed">{origin.description}</p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="stat-item">
              <p className="text-xs text-muted mb-1">{t('origins.altitude')}</p>
              <p className="font-display text-soil text-lg">{origin.altitude}</p>
            </div>
            <div className="stat-item">
              <p className="text-xs text-muted mb-1">{t('origins.process')}</p>
              <p className="font-display text-soil text-lg">{origin.process}</p>
            </div>
            <div className="stat-item">
              <p className="text-xs text-muted mb-1">{t('origins.harvest')}</p>
              <p className="font-display text-soil text-lg">{origin.harvest}</p>
            </div>
            <div className="stat-item">
              <p className="text-xs text-muted mb-1">{t('origins.varieties')}</p>
              <p className="font-display text-soil text-lg">{origin.varieties}</p>
            </div>
            <div className="stat-item">
              <p className="text-xs text-muted mb-1">{t('origins.score')}</p>
              <p className="font-display text-soil text-lg">{origin.score}</p>
            </div>
            <div className="stat-item">
              <p className="text-xs text-muted mb-1">{t('origins.farm.label')}</p>
              <p className="font-display text-soil text-lg">{origin.farm}</p>
            </div>
          </div>

          {/* Flavor tags */}
          <div>
            <p className="text-xs text-muted mb-3 uppercase tracking-wider">{t('origins.flavor.label')}</p>
            <div className="flex flex-wrap gap-2">
              {origin.flavors.map((f, i) => (
                <span key={i} className="flavor-tag text-muted">{f}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="mt-12 pt-12 border-t border-border/30">
        <div className="max-w-3xl">
          <p className="handwritten text-baked mb-4">{t('origins.story.label')}</p>
          <p className="text-muted leading-relaxed text-sm">{origin.story}</p>
        </div>
      </div>
    </div>
  );
}

export default OriginDetail;
