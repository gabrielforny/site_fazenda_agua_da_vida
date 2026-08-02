import styles from './About.module.css';
import { VideoFacade } from '../ui/VideoFacade';
import { siteConfig } from '../../config/site';
import { useSectionView } from '../../hooks/useSectionView';

export function About() {
  const ref = useSectionView<HTMLElement>('sobre');

  return (
    <section id="sobre" className="section section--surface" ref={ref} aria-labelledby="sobre-heading">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.textCol}>
            <h2 id="sobre-heading" className="section-heading">
              Sobre o Espaço Água da Vida
            </h2>
            <p>
              O Espaço Água da Vida é um refúgio cercado pela Mata
              Atlântica, aos pés da Serra das Araras e a apenas 3 km da
              Rodovia Presidente Dutra, entre Paracambi e Piraí.
            </p>
            <p>
              Aqui, natureza, conforto e acolhimento se encontram em um
              espaço preparado para receber famílias, grupos, igrejas e
              celebrações especiais.
            </p>
            <p>
              Seja para descansar durante um final de semana, reunir a
              família para um churrasco, realizar um retiro, promover uma
              confraternização ou celebrar um casamento, a fazenda oferece
              uma experiência tranquila, aconchegante e próxima da natureza.
            </p>
            <p>
              Nossas suítes são confortáveis, silenciosas e equipadas com
              ar-condicionado, proporcionando o descanso necessário depois de
              um dia de lazer ou celebração.
            </p>
          </div>
          <VideoFacade
            videoUrl={siteConfig.mainVideoUrl}
            title="Conheça o Espaço Água da Vida"
            videoType="institutional"
          />
        </div>
      </div>
    </section>
  );
}
