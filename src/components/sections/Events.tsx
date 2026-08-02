import styles from './Events.module.css';
import { eventTypes } from '../../data/events';
import { ImageCarousel } from '../ui/ImageCarousel';
import { WhatsappButton } from '../ui/WhatsappButton';
import { useSectionView } from '../../hooks/useSectionView';

const EVENT_PHOTOS = [
  {
    id: 'casal-feliz-area-comum-decorada',
    alt: 'Casal celebrando na área comum decorada da fazenda',
    width: 3024,
    height: 3780,
  },
  { id: 'evento-1', alt: 'Momento de um evento realizado no espaço', width: 2585, height: 3231 },
  { id: 'evento-2', alt: 'Momento de um evento realizado no espaço', width: 3666, height: 4582 },
  { id: 'evento-3', alt: 'Momento de um evento realizado no espaço', width: 2487, height: 3109 },
  { id: 'evento-4', alt: 'Momento de um evento realizado no espaço', width: 5637, height: 4510 },
  { id: 'evento-5', alt: 'Momento de um evento realizado no espaço', width: 4000, height: 5000 },
  { id: 'evento-6', alt: 'Momento de um evento realizado no espaço', width: 3024, height: 3780 },
];

export function Events() {
  const ref = useSectionView<HTMLElement>('eventos');

  return (
    <section
      id="eventos"
      className="section"
      ref={ref}
      aria-labelledby="eventos-heading"
    >
      <div className="container">
        <div className={styles.wrapper}>
          <div>
            <h2 id="eventos-heading" className="section-heading">
              Eventos
            </h2>
            <p className={styles.lead}>
              Um cenário acolhedor para momentos que merecem ser lembrados. Da
              tranquilidade de um retiro à celebração de um casamento, nossa
              estrutura pode receber diferentes formatos de eventos, sempre
              em contato com a natureza e com o cuidado necessário para que
              cada encontro seja especial.
            </p>
            <ul className={styles.tags}>
              {eventTypes.map((type) => (
                <li key={type.id} className={styles.tag}>
                  {type.title}
                </li>
              ))}
            </ul>
            <WhatsappButton
              ctaLocation="events"
              ctaText="Solicitar orçamento"
            />
          </div>
          <ImageCarousel images={EVENT_PHOTOS} />
        </div>
      </div>
    </section>
  );
}
