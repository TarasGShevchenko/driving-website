export const routes = {
  main: { href: '/', label: 'Головна' },
  price: { href: '/price', label: 'Вартість' },
  individually: { href: '/individually', label: 'Індивідуально' },
  about: { href: '/about', label: 'Про компанію' },
  contact: { href: '/contact', label: 'Контакти' },
}

// Not in `routes`: that object builds the nav menu. Google Ads/GTM rely on this exact path.
export const THANK_YOU_PATH = '/thank-you-page'
