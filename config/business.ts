/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Skay Pet",
  brand: "Skay Pet",
  label: "Banho e tosa",
  theme: "bright",
  headline: "Dia de banho, dia de alegria.",
  subtitle:
    "Banho e tosa para pets no Parque da Matriz, em Cachoeirinha. Consulte um horário por telefone.",
  cta: "Consultar horário",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 98983-1390",
  number: "5551989831390",
  whatsapp: false,
  address: "Rua Bauru, 556",
  district: "Parque da Matriz",
  social: "",
  socialLabel: "",
  intro:
    "A Skay Pet é um estabelecimento de banho e tosa em Cachoeirinha. A proposta digital concentra informações, localização e contato para consultar a agenda.",
  photo:
    "Cão de pelagem branca após a estética, fotografia ilustrativa gerada.",
  steps: [
    ["Escolha o cuidado", "Banho ou tosa."],
    [
      "Ligue para consultar",
      "Converse com a equipe sobre dia, hora e necessidades do pet.",
    ],
    [
      "Prepare a visita",
      "Confirme preço e orientações antes de levar seu animal.",
    ],
  ],
  features: [
    ["Banho", "Consulte o serviço de higiene."],
    ["Tosa", "Combine o acabamento adequado ao pet."],
    ["No Parque da Matriz", "Atendimento local em Cachoeirinha."],
  ],
  faqs: [
    [
      "O número tem WhatsApp?",
      "O telefone comercial foi localizado; o uso de WhatsApp ainda precisa ser confirmado.",
    ],
    [
      "Há serviço de busca?",
      "A disponibilidade de busca e entrega deve ser confirmada com a equipe.",
    ],
    [
      "Qual o horário?",
      "As fontes apresentam horários divergentes. Ligue antes da visita.",
    ],
  ],
  mark: "SP",
  phoneNumber: "5551989831390",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
