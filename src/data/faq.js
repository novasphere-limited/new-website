import icon1 from '../assets/faq/icon-1.svg'
import icon2 from '../assets/faq/icon-2.svg'
import icon3 from '../assets/faq/icon-3.svg'
import topic1 from '../assets/faq/topic-1.png'
import topic2 from '../assets/faq/topic-2.png'
import topic3 from '../assets/faq/topic-3.png'
import topic4 from '../assets/faq/topic-4.png'

// FAQ topics, laid out like payymenow.com/faq: a card per topic on /faq, and an
// article per topic on /faq/:id. `blocks` render in order: a heading, a
// paragraph or a bullet list. `questions` show as the accordion under it.
export const FAQ_TOPICS = [
  {
    id: '1',
    icon: icon1,
    title: 'Getting started on PayyMe',
    heading: 'About PayyMe',
    subtitle: 'What is PayyMe and how do we operate?',
    image: topic1,
    blocks: [
      { p: 'Welcome to PayyMe, we are glad you are interested in exploring new payment options to truly become digital.' },
      { h: 'What is PayyMe?' },
      { p: 'We are a fintech company that offers several products and services that promote digital payment solutions such as:' },
      { list: ['Local payments (send and receive money)', 'Data and airtime', 'Bill payment', 'Escrow, split bills and invoicing'] },
      { p: 'Using PayyMe puts you in charge of your funds, whether you need to send money late at night or pay a bill on the go.' },
      { h: 'Which countries do we operate in?' },
      { list: ['We currently operate in Nigeria'] },
    ],
    questions: [
      {
        q: 'What is PayyMe?',
        a: 'PayyMe is a unified financial workspace for individuals and businesses. It combines payments, transfers, escrow, bill payments, team management and analytics into one secure platform.',
      },
      {
        q: 'How do I open a PayyMe account?',
        a: 'Download the PayyMe app from Google Play or the App Store, sign up with your phone number and follow the steps to verify your account.',
      },
    ],
  },
  {
    id: '2',
    icon: icon2,
    title: 'Account Verification and Managements',
    heading: 'Account Verification and Management',
    subtitle: 'How we verify accounts and keep them safe.',
    image: topic2,
    blocks: [
      {
        p: 'PayyMe is a community built on trust. To maintain that trust amongst users, you will be required to verify your account before you are able to carry out transactions on your PayyMe account.',
      },
      { h: 'What document do you need to verify your account on PayyMe?' },
      { p: 'You need your BVN (Bank Verification Number), which is requested during registration to verify your account.' },
    ],
    questions: [
      {
        q: 'Can businesses manage multiple branches and team members?',
        a: 'Yes. Business accounts can create branches, add team members, assign role-based permissions and monitor all transactions across every branch from a single dashboard.',
      },
      {
        q: 'How does PayyMe help protect my account?',
        a: 'PayyMe provides two-factor authentication, biometric login, trusted device management, real-time login alerts and a security score so you always know the state of your account protection.',
      },
    ],
  },
  {
    id: '3',
    icon: icon3,
    title: 'Cash Deposits',
    heading: 'Cash Deposit',
    subtitle: 'Adding money to your PayyMe wallet.',
    image: topic3,
    blocks: [
      { h: 'Cash Deposit' },
      { p: 'Here are the steps to add cash to your PayyMe wallet:' },
      {
        list: [
          'Open the PayyMe app and tap Add Money on your wallet.',
          'Copy your PayyMe account number.',
          'Transfer to that account number from any bank app.',
          'Your wallet balance updates as soon as the transfer arrives.',
        ],
      },
    ],
    questions: [
      {
        q: 'Can I pay bills through PayyMe?',
        a: 'Yes, PayyMe supports airtime, data bundles, cable TV subscriptions and electricity payments across major providers, all processed instantly.',
      },
    ],
  },
  {
    id: '4',
    icon: icon3,
    title: 'Send & Receive Cash',
    heading: 'Send & Receive Cash',
    subtitle: 'Moving money in and out of PayyMe.',
    image: topic4,
    blocks: [
      { h: 'Send and receive cash' },
      { p: 'With PayyMe you can send money to any PayyMe user or bank account, request payments and pay for:' },
      { list: ['Airtime, data and bill payments', 'Split bills with friends', 'Invoices from your customers'] },
    ],
    questions: [
      {
        q: 'Can I send and request money with PayyMe?',
        a: 'Yes. You can send money instantly to any PayyMe user or bank account, and create payment requests that others can pay directly through a link or the app.',
      },
      {
        q: 'How does PayyMe Escrow work?',
        a: 'You initiate an escrow transaction and the funds are held securely in a protected wallet. They are only released to the merchant after you confirm the agreed conditions have been met. Both parties receive status updates throughout.',
      },
    ],
  },
]
