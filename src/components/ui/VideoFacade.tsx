import { useState } from 'react';
import { Play } from 'lucide-react';
import styles from './VideoFacade.module.css';
import { extractYoutubeId } from '../../utils/youtube';
import { track } from '../../lib/tracking/track';
import type { VideoType } from '../../types/tracking';

type VideoFacadeProps = {
  videoUrl: string;
  title: string;
  videoType: VideoType;
};

export function VideoFacade({ videoUrl, title, videoType }: VideoFacadeProps) {
  const [playing, setPlaying] = useState(false);
  const videoId = extractYoutubeId(videoUrl);

  if (!videoId) return null;

  function handlePlay() {
    track({ event: 'video_play', videoType });
    setPlaying(true);
  }

  return (
    <div className={styles.wrapper}>
      {playing ? (
        <iframe
          className={styles.frame}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className={styles.thumbButton}
          onClick={handlePlay}
          aria-label={`Reproduzir vídeo: ${title}`}
        >
          <img
            className={styles.thumb}
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            width={480}
            height={360}
          />
          <span className={styles.scrim}>
            <span className={styles.playCircle}>
              <Play size={30} fill="currentColor" aria-hidden="true" />
            </span>
          </span>
          <span className={styles.title}>{title}</span>
        </button>
      )}
    </div>
  );
}
