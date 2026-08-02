import { VideoFacade } from '../ui/VideoFacade';
import { WhatsappButton } from '../ui/WhatsappButton';
import { siteConfig } from '../../config/site';
import { isValidVideoUrl } from '../../utils/youtube';

export function EventVideo() {
  if (!isValidVideoUrl(siteConfig.eventVideoUrl)) return null;

  return (
    <section className="section" aria-labelledby="event-video-heading">
      <div
        className="container"
        style={{ maxWidth: 760, textAlign: 'center' }}
      >
        <h2 id="event-video-heading" className="section-heading">
          Um evento no Espaço Água da Vida
        </h2>
        <div style={{ marginTop: 'var(--space-xl)' }}>
          <VideoFacade
            videoUrl={siteConfig.eventVideoUrl}
            title="Evento realizado no Espaço Água da Vida"
            videoType="event"
          />
        </div>
        <div style={{ marginTop: 'var(--space-xl)' }}>
          <WhatsappButton ctaLocation="events" ctaText="Reservar uma data" />
        </div>
      </div>
    </section>
  );
}
