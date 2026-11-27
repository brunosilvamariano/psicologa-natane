import brand from './brand.json'

export type ContactMessage = keyof typeof brand.contactMessages

export function whatsappHref(kind: ContactMessage = 'general') {
  const base = brand.social.whatsapp?.split('?')[0]
  if (!base) return '/contato'
  const message = brand.contactMessages[kind] || brand.contactMessages.general
  return `${base}?text=${encodeURIComponent(message)}`
}
