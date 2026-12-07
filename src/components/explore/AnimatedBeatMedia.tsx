import React, { useEffect, useState } from 'react';
import { getStoryBeatVideoUrl } from '../../data/storyVideoManifest';
import { assetUrl } from '../../utils/assetUrl';
import { resolvePlayableAudioUrl } from '../../utils/offlineAudio';

interface AnimatedBeatMediaProps {
  imageUrl: string;
  imageAlt: string;
  className?: string;
}

export const AnimatedBeatMedia: React.FC<AnimatedBeatMediaProps> = ({
  imageUrl,
  imageAlt,
  className = 'w-full aspect-[6/5] object-cover block',
}) => {
  const remoteVideoUrl = getStoryBeatVideoUrl(imageUrl);
  const [resolvedVideoSrc, setResolvedVideoSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (!remoteVideoUrl) return;
    let cancelled = false;
    let revokeUrl: (() => void) | undefined;

    resolvePlayableAudioUrl(remoteVideoUrl)
      .then((res) => {
        if (cancelled) {
          res.revoke?.();
          return;
        }
        revokeUrl = res.revoke;
        setResolvedVideoSrc(res.src);
      })
      .catch(() => {
        if (!cancelled) {
          setVideoFailed(true);
        }
      });

    return () => {
      cancelled = true;
      revokeUrl?.();
    };
  }, [remoteVideoUrl]);

  const showVideo = Boolean(resolvedVideoSrc && !videoFailed);

  return (
    <div className="relative bg-[#F5EFE4] border-b border-[#EFE9DD] overflow-hidden">
      <img
        src={assetUrl(imageUrl)}
        alt={imageAlt}
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.dataset.fallbackApplied) {
            img.dataset.fallbackApplied = '1';
            img.src = assetUrl('/images/stories/creation-eden-1.webp');
          }
        }}
        className={className}
        loading="lazy"
      />
      {showVideo && (
        <video
          src={resolvedVideoSrc ?? undefined}
          poster={assetUrl(imageUrl)}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};
