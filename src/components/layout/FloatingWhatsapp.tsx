import styles from './FloatingWhatsapp.module.css';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import { track } from '../../lib/tracking/track';
import { WhatsappIcon } from '../ui/SocialIcons';

export function FloatingWhatsapp() {
  return (
    <a
      className={styles.floating}
      href={buildWhatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Espaço Água da Vida pelo WhatsApp"
      onClick={() =>
        track({
          event: 'whatsapp_click',
          category: 'contact',
          ctaLocation: 'floating',
          ctaText: 'Falar pelo WhatsApp',
        })
      }
    >
      <WhatsappIcon size={28} />
    </a>
  );
}
