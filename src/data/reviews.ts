export type Review = {
  id: string;
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  source: 'Google';
};

// PREENCHER: nenhuma avaliação real foi fornecida ainda. Substitua o array
// abaixo por avaliações reais copiadas do Google Perfil da Empresa (nome,
// nota e comentário). Enquanto estiver vazio, a seção de avaliações não é
// renderizada.
export const reviews: Review[] = [];

// PREENCHER: link para a página de avaliações do Google (o mesmo Place ID
// pode ser usado para montar a URL "Ver todas as avaliações").
export const googleReviewsUrl = 'INSERIR_LINK_DE_AVALIACOES_DO_GOOGLE';
