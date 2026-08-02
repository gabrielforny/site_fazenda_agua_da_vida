import styles from './Activities.module.css';
import { activities } from '../../data/activities';
import { ResponsiveImage } from '../ui/ResponsiveImage';

export function Activities() {
  return (
    <section id="estrutura" className="section" aria-labelledby="estrutura-heading">
      <div className="container">
        <h2 id="estrutura-heading" className="section-heading">
          Estrutura e lazer
        </h2>
        <p className="section-lead">
          Espaços pensados para o descanso, a diversão e a convivência entre
          famílias, grupos e convidados.
        </p>
        <ul className={styles.grid}>
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <li key={activity.id} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <ResponsiveImage
                    id={activity.imageId}
                    alt={activity.title}
                    width={3024}
                    height={3780}
                    sizes="(min-width: 960px) 24vw, (min-width: 640px) 45vw, 90vw"
                  />
                </div>
                <div className={styles.body}>
                  <span className={styles.iconRow}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className={styles.cardTitle}>{activity.title}</h3>
                  <p className={styles.cardText}>{activity.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
