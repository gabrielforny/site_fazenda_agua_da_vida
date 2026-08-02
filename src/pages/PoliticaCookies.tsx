import { useSeo } from '../hooks/useSeo';

export function PoliticaCookies() {
  useSeo({
    title: 'Política de Cookies | Espaço Água da Vida',
    description: 'Como o site do Espaço Água da Vida utiliza cookies.',
    path: '/politica-de-cookies',
  });

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <h1 className="section-heading">Política de Cookies</h1>
        <div style={{ color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p>
            Utilizamos cookies e tecnologias semelhantes para o funcionamento
            do site e, quando autorizado por você, para análise de uso e
            publicidade. Este conteúdo é uma estrutura técnica inicial e não
            substitui uma avaliação jurídica específica para o negócio.
          </p>
          <p>
            <strong>Necessários:</strong> essenciais para o funcionamento
            básico do site, como lembrar sua decisão sobre cookies. Sempre
            ativos.
          </p>
          <p>
            <strong>Análise:</strong> nos ajudam a entender como o site é
            utilizado, por meio do Google Tag Manager. Só são ativados com o
            seu consentimento.
          </p>
          <p>
            <strong>Publicidade:</strong> utilizados para mensurar e, quando
            aplicável, personalizar anúncios. Só são ativados com o seu
            consentimento.
          </p>
          <p>
            Você pode alterar sua decisão sobre cookies a qualquer momento
            limpando os dados de navegação deste site no seu navegador.
          </p>
        </div>
      </div>
    </section>
  );
}
