import { siteConfig } from '../config/site';
import { useSeo } from '../hooks/useSeo';

export function PoliticaPrivacidade() {
  useSeo({
    title: 'Política de Privacidade | Espaço Água da Vida',
    description: 'Como o Espaço Água da Vida trata os dados coletados no site.',
    path: '/politica-de-privacidade',
  });

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <h1 className="section-heading">Política de Privacidade</h1>
        <div style={{ color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p>
            Esta página descreve, em linhas gerais, como o site da{' '}
            {siteConfig.name} trata as informações coletadas durante a
            navegação. Este conteúdo é uma estrutura técnica inicial e não
            substitui uma avaliação jurídica específica para o negócio.
          </p>
          <p>
            Coletamos dados de navegação (como páginas visitadas e origem do
            acesso) por meio de ferramentas de mensuração, apenas quando você
            autoriza cookies de análise ou publicidade no banner de
            consentimento.
          </p>
          <p>
            Ao entrar em contato pelo WhatsApp, as informações trocadas na
            conversa são tratadas diretamente pela equipe da fazenda, fora do
            site.
          </p>
          <p>
            Para dúvidas sobre o tratamento de dados, entre em contato pelo
            e-mail <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
