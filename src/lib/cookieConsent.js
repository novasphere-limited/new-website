// The visitor's cookie choice, kept in a first-party cookie for a year.
// 'all' allows analytics and similar cookies; 'essential' allows only what the
// site needs to work. Anything that sets optional cookies should check
// hasOptionalConsent() first, and listen for CONSENT_EVENT to start later.

const NAME = 'payyme_cookie_consent'
const MAX_AGE = 60 * 60 * 24 * 365
export const CONSENT_EVENT = 'payyme:cookie-consent'
export const OPEN_SETTINGS_EVENT = 'payyme:cookie-settings'

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))

export function getConsent() {
  try {
    const match = document.cookie.split('; ').find((c) => c.startsWith(`${NAME}=`))
    const value = match?.slice(NAME.length + 1)
    return value === 'all' || value === 'essential' ? value : null
  } catch {
    return null
  }
}

export function setConsent(value) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${NAME}=${value}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }))
}

export const hasOptionalConsent = () => getConsent() === 'all'
