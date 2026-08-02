import { Star } from 'lucide-react';
import styles from './Reviews.module.css';
import { reviews, googleReviewsUrl } from '../../data/reviews';
import { siteConfig } from '../../config/site';
import { ElfsightWidget } from '../ui/ElfsightWidget';

export function Reviews() {
  const hasWidget = !siteConfig.googleReviewsWidgetId.startsWith('INSERIR_');
  const hasManualReviews = reviews.length > 0;

  if (!hasWidget && !hasManualReviews) return null;

  const showLink = !googleReviewsUrl.startsWith('INSERIR_');

  return (
    <section id="avaliacoes" className="section section--surface" aria-labelledby="reviews-heading">
      <div className="container">
        <h2 id="reviews-heading" className="section-heading">
          Avaliações de quem já esteve aqui
        </h2>
        <p className="section-lead">Comentários reais verificados pelo Google.</p>

        {hasWidget ? (
          <div style={{ marginTop: 'var(--space-xl)' }}>
            <ElfsightWidget widgetId={siteConfig.googleReviewsWidgetId} />
          </div>
        ) : (
          <>
            <ul className={styles.grid}>
              {reviews.map((review) => (
                <li key={review.id} className={styles.card}>
                  <div className={styles.stars} aria-label={`Nota ${review.rating} de 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={i < review.rating ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className={styles.comment}>&ldquo;{review.comment}&rdquo;</p>
                  <p className={styles.author}>
                    {review.authorName}
                    <span className={styles.source}>· {review.source}</span>
                  </p>
                </li>
              ))}
            </ul>

            {showLink && (
              <p className={styles.linkRow}>
                <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">
                  Ver todas as avaliações no Google
                </a>
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
