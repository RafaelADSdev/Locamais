/**
 * Dados institucionais, canais de atendimento e cobertura logística da LocaMais.
 * Edite este módulo para atualizar endereço, telefones, horários ou áreas atendidas.
 */

export interface LogisticsZone {
  id: string;
  name: string;
  badge: string;
  dispatchNote: string;
  /** Ponto de referência da zona no mapa de cobertura: [latitude, longitude]. */
  coords: [number, number];
  isHeadquarters?: boolean;
}

export const COMPANY = {
  brandName: 'LocaMais',
  fullName: 'LocaMais Equipamentos & Armazém',
  legalLabel: 'LocaMais Equipamentos do Brasil',
  tagline: 'Locação de maquinário e armazém de obra integrados em Recife.',
  description:
    'Aluguel de máquinas, andaimes, escoramento e ferramentas elétricas para construção civil com armazém de insumos e EPIs em Recife e Região Metropolitana.',
  city: 'Recife',
  state: 'PE',
  neighborhood: 'Arruda',
  streetAddress: 'Rua Petronila Botelho, 143',
  postalCode: '52120-322',
  fullAddress: 'Rua Petronila Botelho, 143, Arruda, Recife - PE, CEP 52120-322',
  addressReference: 'Por trás do campo do Santa Cruz',
  geo: { lat: -8.0274847, lng: -34.8898501 },
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Petronila+Botelho,+143,+Arruda,+Recife+-+PE,+52120-322',
  whatsappDisplay: '(81) 98478-7343',
  whatsappDigits: '5581984787343',
  phoneDisplay: '(81) 98635-3428',
  phoneHref: 'tel:+5581986353428',
  whatsappHref: 'tel:+5581984787343',
  email: 'locamais@hotmail.com',
  instagramHandle: '@locamais_recife',
  instagramUrl: 'https://www.instagram.com/locamais_recife/',
  serviceHours: [
    { label: 'Segunda a sexta', value: '07h30 às 17h30', note: 'Horário comercial padrão' },
    { label: 'Sábado', value: '07h30 às 12h00', note: 'Retiradas e suporte rápido' },
  ],
  siteUrl: 'https://locamais.vercuno.com.br',
} as const;

export const LOGISTICS_ZONES: LogisticsZone[] = [
  {
    id: 'recife-norte-centro',
    name: 'Recife Norte, Arruda e Centro',
    badge: 'Sede Arruda',
    dispatchNote: 'Retirada imediata no balcão da Rua Petronila Botelho ou despacho expresso no mesmo turno.',
    coords: [COMPANY.geo.lat, COMPANY.geo.lng],
    isHeadquarters: true,
  },
  {
    id: 'recife-sul-oeste',
    name: 'Recife Sul e Zona Oeste',
    badge: 'Rota Recife',
    dispatchNote: 'Boa Viagem, Imbiribeira, Afogados, Várzea e Caxangá com entrega programada para o canteiro.',
    coords: [-8.095, -34.915],
  },
  {
    id: 'olinda-paulista',
    name: 'Olinda, Paulista e Igarassu',
    badge: 'Litoral Norte',
    dispatchNote: 'Rotas contínuas pelo corredor norte para obras prediais, galpões e reformas residenciais.',
    coords: [-7.935, -34.875],
  },
  {
    id: 'jaboatao-camaragibe',
    name: 'Jaboatão, Camaragibe e São Lourenço',
    badge: 'Eixo Oeste-Sul',
    dispatchNote: 'Atendimento a condomínios, infraestrutura urbana e empreendimentos em expansão.',
    coords: [-8.05, -35.0],
  },
  {
    id: 'cabo-suape',
    name: 'Cabo de Santo Agostinho e Suape',
    badge: 'Polo Industrial',
    dispatchNote: 'Mobilização programada de maquinário pesado e reposição de EPIs para plantas e galpões.',
    coords: [-8.33, -34.995],
  },
];

export const RENTAL_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Escolha máquinas e insumos',
    description:
      'Combine equipamentos de locação por diária, semana ou mês junto com discos, EPIs e itens do armazém na mesma lista.',
  },
  {
    step: '02',
    title: 'Informe bairro e tipo de entrega',
    description:
      'Indique se prefere retirar no depósito do Arruda ou receber diretamente no canteiro em Recife e Região Metropolitana.',
  },
  {
    step: '03',
    title: 'Receba confirmação no WhatsApp',
    description:
      'Nossa equipe valida disponibilidade, tensão elétrica e condições comerciais para Pessoa Física ou CNPJ em minutos.',
  },
  {
    step: '04',
    title: 'Mobilize a obra sem parar',
    description:
      'Frota testada antes da saída, instruções objetivas de uso e reposição rápida caso precise prorrogar o prazo.',
  },
] as const;

export function buildWhatsAppDirectUrl(customMessage: string): string {
  return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(customMessage)}`;
}

export function buildLocalBusinessJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY.fullName,
    alternateName: COMPANY.brandName,
    url: COMPANY.siteUrl,
    image: `${COMPANY.siteUrl}/og-locamais.png`,
    logo: `${COMPANY.siteUrl}/brand/locamais-logo.png`,
    telephone: `+${COMPANY.whatsappDigits}`,
    sameAs: [COMPANY.instagramUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.streetAddress,
      addressLocality: `${COMPANY.neighborhood}, ${COMPANY.city}`,
      addressRegion: COMPANY.state,
      postalCode: COMPANY.postalCode,
      addressCountry: 'BR',
    },
    areaServed: LOGISTICS_ZONES.map((zone) => zone.name),
  };
}
