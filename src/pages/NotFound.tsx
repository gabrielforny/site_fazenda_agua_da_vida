import { Button } from '../components/ui/Button';
import { useSeo } from '../hooks/useSeo';

export function NotFound() {
  useSeo({
    title: 'Página não encontrada | Espaço Água da Vida',
    description: 'A página que você procura não foi encontrada.',
    path: '/404',
  });

  return (
    <section className="section" style={{ textAlign: 'center' }}>
      <div className="container">
        <h1 className="section-heading">Página não encontrada</h1>
        <p className="section-lead" style={{ margin: '0 auto var(--space-xl)' }}>
          O endereço acessado não existe ou foi movido.
        </p>
        <Button href="/">Voltar para a página principal</Button>
      </div>
    </section>
  );
}
