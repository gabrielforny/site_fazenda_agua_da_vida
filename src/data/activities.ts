import type { LucideIcon } from 'lucide-react';
import {
  Waves,
  Trophy,
  CircleDot,
  Gamepad2,
  Presentation,
  Flame,
  BedDouble,
  Rabbit,
} from 'lucide-react';

export type Activity = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  imageId: string;
};

export const activities: Activity[] = [
  {
    id: 'piscina',
    title: 'Piscina',
    description:
      'Um espaço para se refrescar, relaxar e aproveitar os dias de lazer.',
    icon: Waves,
    imageId: 'visao-piscina',
  },
  {
    id: 'futebol',
    title: 'Campo de futebol',
    description:
      'Perfeito para jogos, integração e momentos de diversão entre os convidados.',
    icon: Trophy,
    imageId: 'foto-do-grupo-no-campo',
  },
  {
    id: 'volei',
    title: 'Quadra de vôlei',
    description:
      'Mais uma opção de atividade para famílias, grupos e confraternizações.',
    icon: CircleDot,
    imageId: 'espaco-externo-lazer',
  },
  {
    id: 'sala-de-jogos',
    title: 'Sala de jogos',
    description:
      'Entretenimento para diferentes idades durante a hospedagem ou evento.',
    icon: Gamepad2,
    imageId: 'pessoal-jogando-sinuca-area-lazer',
  },
  {
    id: 'auditorio',
    title: 'Auditório e espaço para cultos',
    description:
      'Estrutura adequada para encontros, palestras, celebrações e retiros.',
    icon: Presentation,
    imageId: 'auditorio-vazio',
  },
  {
    id: 'churrasco',
    title: 'Área de churrasco e convivência',
    description: 'Um ambiente acolhedor para reunir familiares e amigos.',
    icon: Flame,
    imageId: 'churrasqueiro-cortando-carne',
  },
  {
    id: 'suites',
    title: 'Suítes climatizadas',
    description:
      'Quartos confortáveis, silenciosos e equipados com ar-condicionado.',
    icon: BedDouble,
    imageId: 'banheiro-1',
  },
  {
    id: 'vida-rural',
    title: 'Vida rural',
    description:
      'Uma experiência próxima da natureza e dos animais da fazenda.',
    icon: Rabbit,
    imageId: 'ponei-pastando',
  },
];
