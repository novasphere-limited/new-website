import walletIcon from '../assets/nav/wallet.svg'
import escrowIcon from '../assets/nav/escrow.svg'
import analyticsIcon from '../assets/nav/analytics.svg'
import billsIcon from '../assets/nav/bills.svg'
import paymentsIcon from '../assets/nav/payments.svg'
import requestsIcon from '../assets/nav/requests.svg'
import splitBillsIcon from '../assets/nav/split-bills.svg'
import invoicingIcon from '../assets/nav/invoicing.svg'
import referIcon from '../assets/nav/refer.svg'
import journalIcon from '../assets/nav/journal.svg'

// Store listings are not live yet; replace these with the published app URLs.
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.payyme.app'
export const APP_STORE_URL = 'https://www.apple.com/app-store/'

export const SUPPORT_EMAIL = 'support@payymenow.com'

// Icon tiles are green for core products and indigo for the rest, as in Figma.
const GREEN = 'bg-[rgba(0,168,107,0.1)]'
const INDIGO = 'bg-[rgba(99,102,241,0.1)]'

export const NAV_MENUS = [
  {
    label: 'Products',
    title: 'Products',
    group: 'Core',
    items: [
      { label: 'Wallet', hint: 'Balances & history', icon: walletIcon, tile: GREEN, to: '/products#wallet' },
      { label: 'Escrow', hint: 'Secure held transactions', icon: escrowIcon, tile: GREEN, to: '/products#escrow' },
      { label: 'Analytics', hint: 'Insights & reporting', icon: analyticsIcon, tile: GREEN, to: '/products#analytics' },
      { label: 'Bills', hint: 'Airtime, data, utilities', icon: billsIcon, tile: GREEN, to: '/products#bills' },
      { label: 'Payments', hint: 'Pay & transfer', icon: paymentsIcon, tile: GREEN, to: '/products#payments' },
      { label: 'Requests', hint: 'Send & track payment requests', icon: requestsIcon, tile: INDIGO, to: '/products#payments' },
      { label: 'Split Bills', hint: 'Share costs & settle up', icon: splitBillsIcon, tile: GREEN, to: '/products#bills' },
      { label: 'Invoicing', hint: 'Send invoices, get paid', icon: invoicingIcon, tile: GREEN, to: '/products#bills' },
    ],
  },
  {
    label: 'Explore PayyMe',
    title: 'Community',
    group: 'More',
    items: [
      { label: 'Refer & Earn', hint: 'Invite a friend & earn with us', icon: referIcon, tile: INDIGO, to: '/refer' },
      { label: 'What New on PayyMe', hint: 'The PayyMe Journal', icon: journalIcon, tile: INDIGO, to: '/blog' },
      { label: 'Career', hint: 'Join the PayyMe team', icon: journalIcon, tile: INDIGO, to: '/careers' },
    ],
  },
]

export const ABOUT_LINK = { label: 'About PayyMe', to: '/about' }

export const FOOTER_COLUMNS = [
  {
    title: 'links',
    links: [
      { label: 'home', to: '/' },
      { label: 'about us', to: '/about' },
      { label: 'Download', to: '/#download' },
    ],
  },
  {
    title: 'legal',
    links: [
      { label: 'terms of use', to: '/legal#terms' },
      { label: 'privacy policy', to: '/legal#privacy' },
      { label: 'cookie policy', to: '/legal#cookies' },
    ],
  },
  {
    title: 'product',
    links: [
      { label: 'Features', to: '/products' },
      { label: 'FAQs', to: '/blog?faq#faq' },
      { label: 'reviews', to: '/#reviews' },
    ],
  },
  {
    title: 'Explore PayyMe',
    links: [
      { label: 'Referral', to: '/refer' },
      { label: 'What’s new at PayyMe', to: '/blog' },
      { label: 'Careers', to: '/careers' },
    ],
  },
]
