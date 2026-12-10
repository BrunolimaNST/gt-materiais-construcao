export interface StoreUnit {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  highlight?: string;
  address: string;
  cityState: string;
  phoneDisplay: string;
  phoneHref: string;
  description: string;
  mapsQueryUrl: string;
  mapsEmbedUrl: string;
  isPrimary?: boolean;
}

export interface StoreStatus {
  label: string;
  detail: string;
  tone: 'open' | 'lunch' | 'closed';
}

export const COMPANY = {
  brandName: 'GT Materiais de Construção',
  legalName: 'GT Materiais de Construção LTDA',
  cnpj: '15.429.333/0001-08',
  networkName: 'Feirão Construir+',
  city: 'São Joaquim - SC',
  regionLabel: 'São Joaquim e Região Serrana',
  whatsappNumber: '554931911788',
  whatsappDisplay: '(49) 3191-1788',
  whatsappUrl: 'https://wa.me/554931911788',
  phoneDisplay: '(49) 3233-0531',
  phoneHref: 'tel:+554932330531',
  email: 'gtconstrucao@yahoo.com.br',
  instagramHandle: '@gtmateriais',
  instagramUrl: 'https://instagram.com/gtmateriais',
  hours: {
    schedule: 'Seg a Sáb · 08h00–12h00 e 13h30–18h30',
    morning: '08:00 às 12:00',
    afternoon: '13:30 às 18:30',
    daysLabel: 'Segunda a Sábado',
    note: 'Consulte horários especiais e plantão de entrega via WhatsApp',
  },
  units: [
    {
      id: 'matriz',
      name: 'GT Materiais de Construção — Matriz',
      shortName: 'Matriz — Rua Marcos Batista, 714',
      badge: 'Matriz · Centro',
      address: 'Rua Marcos Batista, 714 - Centro',
      cityState: 'São Joaquim - SC · CEP 88600-000',
      phoneDisplay: '(49) 3233-0531',
      phoneHref: 'tel:+554932330531',
      description:
        'Unidade principal no Centro de São Joaquim com showroom completo, atendimento técnico especializado e saída ágil de entregas.',
      mapsQueryUrl:
        'https://www.google.com/maps/search/?api=1&query=Rua+Marcos+Batista+714+Centro+Sao+Joaquim+SC+88600-000',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Rua+Marcos+Batista+714+Sao+Joaquim+SC&t=&z=16&ie=UTF8&iwloc=&output=embed',
      isPrimary: true,
    },
    {
      id: 'filial',
      name: 'GT Materiais de Construção — Filial',
      shortName: 'Filial — Av. Irineu Bornhausen, 1330',
      badge: 'Filial · Nova Loja',
      highlight: 'Inaugurada em 02/12/2024 · Empresa genuinamente Joaquinense',
      address: 'Av. Irineu Bornhausen, 1330',
      cityState: 'São Joaquim - SC · CEP 88600-000',
      phoneDisplay: '(49) 3191-2065',
      phoneHref: 'tel:+554931912065',
      description:
        'Nossa segunda unidade em São Joaquim, pensada para facilitar o acesso, agilizar retiradas e atender obras com ainda mais rapidez.',
      mapsQueryUrl:
        'https://www.google.com/maps/search/?api=1&query=Av+Irineu+Bornhausen+1330+Sao+Joaquim+SC+88600-000',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Av+Irineu+Bornhausen+1330+Sao+Joaquim+SC&t=&z=16&ie=UTF8&iwloc=&output=embed',
      isPrimary: false,
    },
  ] satisfies StoreUnit[],
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${COMPANY.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function getStoreOpenStatus(now: Date = new Date()): StoreStatus {
  const day = now.getDay(); // 0 = Domingo, 1 = Segunda ... 6 = Sábado
  const minutes = now.getHours() * 60 + now.getMinutes();

  const morningStart = 8 * 60; // 08:00
  const morningEnd = 12 * 60; // 12:00
  const afternoonStart = 13 * 60 + 30; // 13:30
  const afternoonEnd = 18 * 60 + 30; // 18:30

  if (day === 0) {
    return {
      label: 'Fechado hoje (Domingo)',
      detail: 'Abre segunda-feira às 08:00',
      tone: 'closed',
    };
  }

  if (minutes >= morningStart && minutes < morningEnd) {
    return {
      label: 'Aberto agora',
      detail: 'Manhã até 12:00 · Retorna às 13:30',
      tone: 'open',
    };
  }

  if (minutes >= morningEnd && minutes < afternoonStart) {
    return {
      label: 'Intervalo de almoço',
      detail: 'Volta às 13:30',
      tone: 'lunch',
    };
  }

  if (minutes >= afternoonStart && minutes < afternoonEnd) {
    return {
      label: 'Aberto agora',
      detail: 'Atendimento até 18:30',
      tone: 'open',
    };
  }

  return {
    label: 'Fechado no momento',
    detail:
      minutes < morningStart
        ? 'Abre hoje às 08:00'
        : day === 6
          ? 'Abre segunda-feira às 08:00'
          : 'Abre amanhã às 08:00',
    tone: 'closed',
  };
}
