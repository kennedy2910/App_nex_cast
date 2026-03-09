import React from 'react';
import { BannerAd } from '../types';

interface BannerStickerProps {
  banner: BannerAd | null;
  isVisible: boolean;
}

const BannerSticker: React.FC<BannerStickerProps> = ({ banner, isVisible }) => {
  if (!banner) return null;

  const href = String(banner.target_url || banner.url || '').trim();
  const imageUrl = String(banner.image_url || '').trim();
  const message = String(banner.message || '').trim();
  const FrameTag = (href ? 'a' : 'div') as 'a' | 'div';
  const frameProps = href
    ? {
        href,
        target: '_blank',
        rel: 'noreferrer',
        'aria-label': message || 'Banner ADS',
      }
    : {};

  return (
    <div className="pointer-events-none absolute inset-0 z-[35] overflow-visible">
      <FrameTag
        {...frameProps}
        className={[
          'pointer-events-auto absolute right-4 top-4 w-[min(26vw,360px)] min-w-[200px] max-w-[78vw] overflow-hidden rounded-[1.4rem] border border-white/20 bg-transparent shadow-[0_18px_44px_rgba(0,0,0,0.45)] transition-all duration-500 sm:right-6 sm:top-6',
          isVisible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-95 opacity-0',
        ].join(' ')}
      >
        {imageUrl ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
            <img src={imageUrl} alt={message || 'Banner ADS'} className="h-full w-full object-cover" />
          </div>
        ) : null}
      </FrameTag>
    </div>
  );
};

export default BannerSticker;
