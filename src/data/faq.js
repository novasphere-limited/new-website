import icon1 from '../assets/faq/icon-1.svg'
import icon2 from '../assets/faq/icon-2.svg'
import icon3 from '../assets/faq/icon-3.svg'
import topic1 from '../assets/faq/topic-1.png'
import topic2 from '../assets/faq/topic-2.png'
import topic3 from '../assets/faq/topic-3.png'
import topic4 from '../assets/faq/topic-4.png'

// FAQ topics, laid out like payymenow.com/faq: a card per topic, and an article
// per topic. Copy is from the PayyMe FAQ document, one topic per section.
// An answer `a` is a string or a list of parts: a paragraph string, or
// { list: [...] } for bullets. `home: true` also shows the question on the home page.
export const FAQ_TOPICS = [
  {
    id: '1',
    icon: icon1,
    title: 'Getting started on PayyMe',
    heading: 'Getting Started',
    subtitle: 'What PayyMe is, how it works and who it is for.',
    image: topic1,
    blocks: [],
    questions: [
      {
        q: 'What is PayyMe?',
        home: true,
        a: [
          'PayyMe is a digital payment platform designed to give individuals and businesses greater control, transparency and confidence when making and receiving payments.',
          'With PayyMe, you can send and receive money, pay bills, request payments, split bills, create invoices and access business payment tools.',
          'At its core, PayyMe is built around one simple principle: you should always have control over your payments.',
        ],
      },
      {
        q: 'How does PayyMe work?',
        a: [
          'PayyMe allows you to make and receive payments through a simple mobile application.',
          'You can send money, pay bills, request payments, split bills, create invoices and manage business collections.',
          'When someone sends you a payment request, you can review the amount and payment details before deciding whether to approve or decline it.',
          'You remain in control of your payment decisions.',
        ],
      },
      {
        q: 'Is PayyMe a bank?',
        home: true,
        a: [
          'No. PayyMe is a digital payment platform, not a bank or savings institution.',
          'Banking and other regulated financial services associated with PayyMe are facilitated through appropriately licensed financial services and banking partners, within the scope of their respective regulatory authorisations.',
        ],
      },
      {
        q: 'Who can use PayyMe?',
        a: [
          'PayyMe is designed for individuals, merchants, small businesses and organisations that want a simpler and more controlled way to manage payments.',
          'Access to certain features may depend on your location, account verification level and applicable eligibility requirements.',
        ],
      },
    ],
  },
  {
    id: '2',
    icon: icon2,
    title: 'Accounts and Verification',
    heading: 'Accounts and Verification',
    subtitle: 'Opening an account, verification and transaction limits.',
    image: topic2,
    blocks: [],
    questions: [
      {
        q: 'How do I create a PayyMe account?',
        a: [
          'Download the PayyMe mobile application and follow the registration instructions.',
          'You will be required to provide relevant personal information and complete the verification steps applicable to your account.',
          'Once registration and verification are complete, you can begin using the services available to your account.',
        ],
      },
      {
        q: 'Why does PayyMe require identity verification?',
        a: [
          'Identity verification helps protect users, prevent fraud, reduce financial crime and meet applicable regulatory and partner requirements.',
          'The information required depends on your account type, verification level and the services you intend to access.',
        ],
      },
      {
        q: 'What documents do I need to register my business?',
        a: [
          'The requirements depend on the type of business you operate.',
          'You may be asked to provide:',
          {
            list: [
              'Business name and contact information.',
              'Business address and nature of business.',
              "Owner's or authorised representative's identity information.",
              'CAC registration documents, where applicable.',
              'Ownership and beneficial ownership information.',
              'Source-of-funds and expected transaction information.',
            ],
          },
          'Additional documents may be requested depending on your business structure and verification requirements.',
        ],
      },
      {
        q: 'Are there transaction limits?',
        home: true,
        a: [
          'Yes. Transaction limits may depend on your account verification level, business category, transaction type, risk assessment and applicable regulatory or partner requirements.',
          'You may be required to complete additional verification to access higher transaction limits.',
          'Your applicable limits will be communicated through the PayyMe application or official support channels.',
        ],
      },
    ],
  },
  {
    id: '3',
    icon: icon3,
    title: 'Payments and Requests',
    heading: 'Payments and Requests',
    subtitle: 'Sending, receiving and requesting money.',
    image: topic3,
    blocks: [],
    questions: [
      {
        q: 'Can I send and receive money?',
        a: [
          'Yes. PayyMe supports sending and receiving money through the payment services available to your account.',
          'You can also use PayyMe to request payments, pay bills and manage supported business transactions.',
        ],
      },
      {
        q: 'How do payment requests work?',
        a: [
          'Payment requests allow you to request money from another person or business without having to exchange bank account details manually.',
          'The recipient receives the request with the relevant payment information, including the amount and purpose where provided.',
          'They can review the request and decide whether to approve or decline it.',
        ],
      },
      {
        q: 'Do I have to approve every payment request?',
        home: true,
        a: [
          'No. You are not required to approve every payment request you receive.',
          'You can review the sender, amount and payment details before making a decision.',
          'You can approve or decline a request. Receiving a payment request does not automatically authorise a debit.',
        ],
      },
      {
        q: 'How does PayyMe protect me from unwanted payment requests?',
        a: [
          'PayyMe includes controls designed to reduce spam, repeated requests and unwanted payment activity.',
          'These include:',
          {
            list: [
              'The ability to block users.',
              'Restrictions on repeated declined requests.',
              'Temporary restrictions for suspicious request activity.',
              'Monitoring of unusual payment request patterns.',
            ],
          },
          'These controls are designed to help ensure that payment requests remain useful rather than becoming a channel for harassment or abuse.',
        ],
      },
      {
        q: 'Can I request payment from someone who does not have a PayyMe account?',
        a: [
          'Yes. PayyMe allows users and merchants to request payments from people who do not have a PayyMe account.',
          'When a payment is requested from a non-PayyMe user, PayyMe sends a payment link directly to them through WhatsApp or email, depending on the contact details provided.',
          'The recipient can open the link and complete the payment using the available payment methods displayed at checkout, which may include bank transfer or card.',
          'This allows PayyMe users and merchants to receive payments beyond the PayyMe network.',
        ],
      },
    ],
  },
  {
    id: '4',
    icon: icon3,
    title: 'Escrow and Business Tools',
    heading: 'Escrow and Business Tools',
    subtitle: 'Escrow payments and tools for merchants.',
    image: topic4,
    blocks: [],
    questions: [
      {
        q: 'What is PayyMe Escrow and how does it work?',
        home: true,
        a: [
          'PayyMe Escrow is designed to provide additional transaction confidence when two parties need agreed conditions to be met before funds are released.',
          'The recipient sends an escrow payment request to the payer. The payer can review the transaction amount and agreed conditions before deciding whether to accept or decline.',
          'Once the payer accepts the request, the payment is automatically debited and the funds are placed into escrow.',
          'The funds remain in escrow until they are released in accordance with the applicable transaction process and terms.',
          'Escrow is intended to reduce the risks associated with paying before receiving an agreed product or service. However, it does not guarantee the quality or delivery of goods and services.',
        ],
      },
      {
        q: 'Does accepting an escrow request automatically debit my account?',
        a: [
          'Yes. Accepting an escrow payment request automatically authorises the payment. The amount is debited from your account and placed into your escrow wallet.',
          'There is no separate funding step after acceptance.',
          'Before accepting, carefully review the amount, recipient and agreed transaction conditions. Only accept an escrow request if you understand and agree to its terms.',
        ],
      },
      {
        q: 'Can I recall an escrow payment after releasing it?',
        a: [
          'No. Once you release an escrow payment, the release cannot be recalled through PayyMe.',
          'If you believe the other party has failed to meet the agreed transaction conditions, your available recourse through PayyMe is to raise a dispute in accordance with the applicable escrow process.',
          'However, raising a dispute does not guarantee a refund or recovery of funds. Once you voluntarily release an escrow payment, PayyMe cannot guarantee that the funds can be recovered.',
        ],
      },
      {
        q: 'Can I use PayyMe to manage payments for my business?',
        a: [
          'Yes. PayyMe provides business payment tools designed to help merchants receive payments and organise their payment activities.',
          'Depending on the features enabled for your business, you can:',
          {
            list: [
              'Receive customer payments.',
              'Create payment requests.',
              'Generate invoices.',
              'Accept payments through QR checkout.',
              'Manage branch-based payment activities.',
              'Maintain records of business transactions.',
            ],
          },
        ],
      },
      {
        q: 'How do sub-accounts work for businesses?',
        a: [
          'PayyMe allows a business owner to manage business payment activities through one main business account with role-based employee access.',
          "The owner can assign different permissions depending on each employee's responsibilities.",
          'For example:',
          {
            list: [
              'Managers: Can oversee employees and payment activities within their assigned branches.',
              'Accountants: Can view business-wide transaction records but cannot initiate outgoing transactions.',
              'Cashiers: Can manage or view payment requests within their assigned branch and permissions.',
            ],
          },
          "Collections are organised under the business owner's main account, while the owner retains control over employee access and outgoing transactions.",
        ],
      },
    ],
  },
  {
    id: '5',
    icon: icon2,
    title: 'Security, Fees and Support',
    heading: 'Security, Fees and Support',
    subtitle: 'Approvals, fees and getting help.',
    image: topic2,
    blocks: [],
    questions: [
      {
        q: 'Can I cancel a payment after approving it?',
        a: [
          'No. Once you approve a payment, it cannot be cancelled through PayyMe.',
          'Before approving, carefully review the recipient, amount and transaction details. Your approval is your authorization to proceed with the payment.',
          'If you believe a transaction was processed incorrectly or without your authorisation, contact PayyMe support immediately. Any investigation or available remedy will be handled in accordance with the applicable terms and payment partner processes.',
        ],
      },
      {
        q: 'What fees does PayyMe charge, and how can I get help?',
        home: true,
        a: [
          'Fees depend on the type of transaction or service being used.',
          'Any applicable charges should be displayed or communicated before you confirm a transaction.',
          'If you need assistance with your account, a transaction or any PayyMe service, you can contact our support team through the official support channels provided in the application or on our website.',
        ],
      },
    ],
  },
]

export const HOME_FAQS = FAQ_TOPICS.flatMap((t) => t.questions).filter((q) => q.home)
