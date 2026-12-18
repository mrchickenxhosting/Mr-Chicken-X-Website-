export const RAW_PHONE = '9601031750';
export const COUNTRY_CODE = '91';
export const WHATSAPP_NUMBER = `${COUNTRY_CODE}${RAW_PHONE}`;
export const DISPLAY_PHONE = '+91 96010 31750';
export const TEL_HREF = `tel:+${WHATSAPP_NUMBER}`;

export const DEFAULT_ENQUIRY_MESSAGE =
  'Hi Mr Chicken X, I would like to enquire about the Poultry Trading & Fleet ERP software.';

export function getWhatsAppUrl(message = DEFAULT_ENQUIRY_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
