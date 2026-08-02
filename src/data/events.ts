export type EventType = {
  id: string;
  title: string;
};

export const eventTypes: EventType[] = [
  { id: 'casamentos', title: 'Casamentos' },
  { id: 'retiros', title: 'Retiros de igrejas' },
  { id: 'confraternizacoes', title: 'Confraternizações' },
  { id: 'festas-juninas', title: 'Festas juninas' },
  { id: 'eventos-familiares', title: 'Eventos familiares' },
  { id: 'finais-de-semana', title: 'Finais de semana em família' },
  { id: 'celebracoes', title: 'Celebrações especiais' },
];
