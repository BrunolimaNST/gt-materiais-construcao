export type ObraStage = 'todos' | 'obra-bruta' | 'instalacoes' | 'acabamento' | 'ferramentas';

export interface ProductCategory {
  id: string;
  title: string;
  stage: Exclude<ObraStage, 'todos'>;
  tag: string;
  description: string;
  highlights: string[];
  localImage: string;
  image: string;
  imageAlt: string;
}

export interface PartnerBrand {
  name: string;
  specialty: string;
  logoSrc: string;
}

export const OBRA_STAGES: { id: ObraStage; label: string }[] = [
  { id: 'todos', label: 'Todos os Materiais' },
  { id: 'obra-bruta', label: 'Obra Bruta' },
  { id: 'instalacoes', label: 'Instalações' },
  { id: 'acabamento', label: 'Acabamento & Pintura' },
  { id: 'ferramentas', label: 'Ferramentas & Ferragens' },
];

export const NETWORK_LOGO_SRC = '/assets/brands/feirao-construir-mais.webp';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'basico-estrutural',
    title: 'Básico e Estrutural',
    stage: 'obra-bruta',
    tag: 'Fundação ao Telhado',
    description:
      'Cimentos, argamassas, vergalhões, treliças, telhas e impermeabilizantes para dar segurança à estrutura da sua obra.',
    highlights: ['Cimentos e Argamassas', 'Aço e Vergalhões', 'Telhas Cejotel'],
    localImage: '/assets/categories/basico-estrutural.webp',
    image:
      'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Materiais básicos e estruturais para construção civil',
  },
  {
    id: 'hidraulica-eletrica',
    title: 'Hidráulica e Elétrica',
    stage: 'instalacoes',
    tag: 'Instalações Seguras',
    description:
      'Tubos, conexões, registros, fios, cabos, disjuntores e duchas com padrão de qualidade para instalações sem dor de cabeça.',
    highlights: ['Amanco Wavin', 'Duchas Zagonel', 'Fios e Disjuntores'],
    localImage: '/assets/categories/hidraulica-eletrica.webp',
    image:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Materiais elétricos e hidráulicos para obras',
  },
  {
    id: 'pisos-revestimentos',
    title: 'Pisos e Revestimentos',
    stage: 'acabamento',
    tag: 'Acabamento',
    description:
      'Porcelanatos, cerâmicas, argamassas colantes e rejuntes para áreas internas, externas e fachadas de alto padrão.',
    highlights: ['Porcelanatos e Cerâmicas', 'Argamassas Colatech', 'Rejuntes e Rodapés'],
    localImage: '/assets/categories/pisos-revestimentos.webp',
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Pisos, porcelanatos e revestimentos modernos',
  },
  {
    id: 'tintas-acabamentos',
    title: 'Tintas e Acabamentos',
    stage: 'acabamento',
    tag: 'Cor e Proteção',
    description:
      'Tintas acrílicas, esmaltes, texturas, seladores, massas e acessórios completos para pintura profissional ou residencial.',
    highlights: ['Tintas Suvinil', 'Tintas Resicolor', 'Pincéis e Rolos Atlas'],
    localImage: '/assets/categories/tintas-acabamentos.webp',
    image:
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Tintas, pincéis e acessórios de pintura',
  },
  {
    id: 'ferramentas-ferragens',
    title: 'Ferramentas e Ferragens',
    stage: 'ferramentas',
    tag: 'Uso Profissional',
    description:
      'Ferramentas elétricas, manuais, fixadores, parafusos, fechaduras e EPIs para agilizar o dia a dia no canteiro de obras.',
    highlights: ['Ferramentas Bosch', 'Fixadores Fixavit', 'Ferragens e EPIs'],
    localImage: '/assets/categories/ferramentas-ferragens.webp',
    image:
      'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Ferramentas profissionais e ferragens para construção',
  },
];

export const PARTNER_BRANDS: PartnerBrand[] = [
  { name: 'Suvinil', specialty: 'Tintas e Acabamentos', logoSrc: '/assets/brands/suvinil.webp' },
  { name: 'Bosch', specialty: 'Ferramentas Elétricas', logoSrc: '/assets/brands/bosch.webp' },
  { name: 'Amanco Wavin', specialty: 'Tubos e Conexões', logoSrc: '/assets/brands/amanco-wavin.webp' },
  { name: 'Atlas', specialty: 'Acessórios de Pintura', logoSrc: '/assets/brands/atlas.webp' },
  { name: 'Resicolor', specialty: 'Tintas Imobiliárias', logoSrc: '/assets/brands/resicolor.webp' },
  { name: 'Colatech', specialty: 'Argamassas e Rejuntes', logoSrc: '/assets/brands/colatech.webp' },
  { name: 'Fixavit', specialty: 'Fixadores e Ferragens', logoSrc: '/assets/brands/fixavit.webp' },
  { name: 'Cejotel', specialty: 'Telhas e Coberturas', logoSrc: '/assets/brands/cejotel.webp' },
  { name: 'Bertazoli', specialty: 'Materiais e Estruturas', logoSrc: '/assets/brands/bertazoli.webp' },
  { name: 'Zagonel', specialty: 'Chuveiros e Iluminação', logoSrc: '/assets/brands/zagonel.webp' },
];
