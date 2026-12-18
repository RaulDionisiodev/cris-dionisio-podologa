const WHATSAPP_DDD = '21';
const WHATSAPP_NUMBER = '978869750';

export const SITE = {
  name: 'Cris Dionísio',
  role: 'Podóloga',
  phoneDisplay: '(21) 97886-9750',
  whatsappNumber: `55${WHATSAPP_DDD}${WHATSAPP_NUMBER}`,
  address: {
    street: 'Rua Beira Linha, 16',
    neighborhood: 'São Bento',
    city: 'Duque de Caxias',
    state: 'RJ',
    postalCode: '25045-366',
    reference: 'Em frente à academia do Wallace',
  },
  developer: 'Raul Dionisio'
} as const;

export const ADDRESS_LINE = `${SITE.address.neighborhood}, ${SITE.address.city} - ${SITE.address.state}, CEP ${SITE.address.postalCode}`;

export function whatsappLink(message = 'Olá, Cris! Gostaria de agendar um atendimento.'): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const MAPS_QUERY = encodeURIComponent(
  `${SITE.address.street}, ${SITE.address.neighborhood}, ${SITE.address.city} - ${SITE.address.state}, ${SITE.address.postalCode}`,
);

export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&z=17&hl=pt-BR&output=embed`;
