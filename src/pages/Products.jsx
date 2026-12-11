import PageShell from '../components/PageShell.jsx'
import {
  BadgeCheckIcon,
  BellIcon,
  BoltIcon,
  ClockIcon,
  FilterIcon,
  FingerprintIcon,
  GridIcon,
  LockIcon,
  MessageIcon,
  PhoneIcon,
  ReceiptIcon,
  SignalIcon,
  TrendDownIcon,
  TrendUpIcon,
  TvIcon,
} from '../components/Icons.jsx'
import heroRings from '../assets/home/hero-rings.svg'
import heroPhone from '../assets/products/hero-phone.webp'
import chipA from '../assets/products/chip-a.png'
import chipB from '../assets/products/chip-b.png'
import chipEscrow from '../assets/products/chip-escrow.png'
import logo from '../assets/home/logo.webp'
import walletCheck from '../assets/products/wallet-check.svg'
import moneySilver from '../assets/products/money-phone-silver.png'
import moneyScreen from '../assets/products/money-phone-screen.webp'
import moneyMask from '../assets/products/money-phone-mask.svg'
import moneyStarA from '../assets/products/money-star-a.svg'
import moneyStarB from '../assets/products/money-star-b.svg'
import escrowCheck from '../assets/products/escrow-check.svg'
import escrowCard from '../assets/products/escrow-card.png'
import branchMockup from '../assets/products/branch-mockup.png'
import analyticsPhone from '../assets/products/analytics-phone.webp'
import disputeMockup from '../assets/products/dispute-mockup.png'
import securityMockup from '../assets/products/security-mockup.png'
import dashboard from '../assets/products/dashboard.png'

const Eyebrow = ({ children, className = '' }) => (
  <p className={`text-[11px] leading-[16.5px] tracking-[1.65px] text-brand uppercase ${className}`}>{children}</p>
)

const H2 = ({ children, className = '' }) => (
  <h2 className={`text-[34px] leading-[1.25] font-semibold md:text-[48px] md:leading-[60px] ${className}`}>{children}</h2>
)

const WALLET_FEATURES = ['Regular wallet', 'Escrow wallet', 'Send Money', 'Daily limits', 'Add Money', 'Request Money', null, 'Link Card']

const MONEY_STEPS = [
  ['01', 'Send', 'Initiate Payment'],
  ['02', 'Receive', 'Notification Sent'],
  ['03', 'Confirm', 'Sender Confirms'],
  ['04', 'Receipt', 'Transaction Complete'],
]

// Done, done, current, then still to come — the escrow timeline as drawn.
const ESCROW_STEPS = [
  ['Buyer sends funds', 'done'],
  ['Funds held securely', 'done'],
  ['Proof uploaded', 'current'],
  ['Under review', 'todo'],
  ['Release approved', 'todo'],
  ['Merchant receives', 'todo'],
]

const EVERYDAY = [
  { Icon: PhoneIcon, title: 'Airtime', body: 'Airtime Top-up on supported networks' },
  { Icon: BoltIcon, title: 'Electricity', body: 'Prepaid & postpaid meters' },
  { Icon: TvIcon, title: 'Cable TV', body: 'DStv, GOtv and StarTimes' },
  { Icon: MessageIcon, title: 'Payment Requests', body: "Request money from anyone and track when it's paid.", big: true },
  { Icon: SignalIcon, title: 'Data Bundle', body: 'Buy a data bundle for your mobile number' },
  { Icon: ReceiptIcon, title: 'Invoicing for Business', body: 'Every transaction auto-generates a clean, shareable receipt.', big: true },
]

const BRANCH_TREE = [
  ['Business', '— Central account & admin'],
  ['Branches', '— Lagos · Abuja · PH'],
  ['Team Members', '— Admins · Cashiers · Staff'],
  ['Transactions', '— Every payment, tracked'],
]

const REPORTS = [
  [TrendUpIcon, 'Income Tracking'],
  [TrendDownIcon, 'Expense Breakdown'],
  [GridIcon, 'Branch Performance'],
  [FilterIcon, 'Filter by date'],
]

const DISPUTE_STEPS = ['Report Issue', 'Upload Proof', 'Review', 'Resolution']

const SECURITY = [
  [LockIcon, '2FA Authentication'],
  [FingerprintIcon, 'Biometric Login'],
  [PhoneIcon, 'Device Management'],
  [BellIcon, 'Login Alerts'],
  [BadgeCheckIcon, 'Account Verification'],
  [ClockIcon, 'Session Control'],
]

function Hero() {
  return (
    <section className="relative mx-auto max-w-[1440px] px-[16px] xl:h-[655px] xl:px-0">
      <img aria-hidden alt="" src={heroRings} className="pointer-events-none absolute left-[867px] top-[-62px] hidden size-[732px] max-w-none xl:block" />
      <div className="relative flex flex-col items-center gap-[48px] pt-[48px] xl:ml-[127px] xl:flex-row xl:gap-[179px] xl:pt-[89px]">
        <div className="flex max-w-[709px] flex-col gap-[10px]">
          <div className="flex items-center gap-[8px]">
            <span className="size-[8px] rounded-full bg-brand opacity-41" />
            <Eyebrow>Payyme feature</Eyebrow>
          </div>
          <h1 className="mt-[2px] text-[40px] leading-[1.3] font-semibold text-brand-50 md:text-[60px] md:leading-[1.4]">
            Payments, escrow and bills in <span className="text-brand-600">one account</span>
          </h1>
          <p className="text-[16px] leading-[1.5] capitalize text-gray-200 md:text-[18px]">
            Payments, requests, transfers, escrow, bills and team transactions should not live across disconnected tools. PayyMe brings them together
            in one secure financial workspace.
          </p>
        </div>
        <div className="flex h-[469.941px] w-[297.812px] shrink-0 items-center justify-center">
          <div className="relative h-[455.057px] w-[272.113px] rotate-[3.29deg] overflow-hidden">
            <img alt="" src={heroPhone} className="absolute left-[-17.87%] top-[-12.2%] h-[139.34%] w-[130.06%] max-w-none" />
          </div>
        </div>
      </div>
      <img alt="" src={chipB} className="absolute left-[985px] top-[168px] hidden h-[50.6px] w-[149.6px] xl:block" />
      <img alt="" src={chipEscrow} className="absolute left-[1152.68px] top-[285px] hidden h-[126px] w-[259.79px] xl:block" />
      <img alt="" src={chipA} className="absolute left-[955px] top-[415px] hidden h-[34.6px] w-[141.6px] xl:block" />
    </section>
  )
}

// Feature icons drawn as strokes so they stay sharp at any size.
const ORBIT_ICONS = {
  Wallet: 'M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2M3 5v14a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-4',
  Transfers: 'M7 17 17 7M8 7h9v9M4 21h16',
  Requests: 'M17 7 7 17M16 17H7V8M4 3h16',
  Escrow: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9.5 11h5v4h-5zM10.5 11V9.5a1.5 1.5 0 0 1 3 0V11',
  Bills: 'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1zM8 8h8M8 12h8M8 16h5',
  Teams: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  Analytics: 'M3 3v18h18M7 15l4-4 3 3 5-6',
  Disputes: 'M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
}

// Clockwise from the top, as in the design.
const ORBIT = ['Wallet', 'Transfers', 'Requests', 'Escrow', 'Bills', 'Teams', 'Analytics', 'Disputes'].map((label, i) => ({
  label,
  angle: -90 + i * 45,
}))

const ORBIT_RADIUS = 40 // % of the square

// The features slowly circle the PayyMe mark; each card turns back against the
// orbit so its icon and label stay upright.
function EcosystemOrbit() {
  const spin = 'motion-safe:animate-[orbit_60s_linear_infinite]'
  const counter = 'motion-safe:animate-[orbit-reverse_60s_linear_infinite]'
  return (
    <div
      role="img"
      aria-label="Wallet, transfers, requests, escrow, bills, teams, analytics and disputes around PayyMe"
      className="relative mx-auto aspect-square w-full max-w-[547px] shrink-0 lg:mx-0"
    >
      <div className="absolute inset-[10%] rounded-full border-[1.5px] border-[#dcf1e7]" />
      <div className={`absolute inset-0 ${spin}`}>
        {ORBIT.map(({ label, angle }) => (
          <div
            key={`spoke-${label}`}
            className="absolute left-1/2 top-1/2 h-0 origin-left border-t-[1.5px] border-dashed border-[#cdebdc]"
            style={{ width: `${ORBIT_RADIUS}%`, transform: `rotate(${angle}deg)` }}
          />
        ))}
        {ORBIT.map(({ label, angle }) => {
          const rad = (angle * Math.PI) / 180
          return (
            <div
              key={label}
              className="absolute w-[11%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${50 + ORBIT_RADIUS * Math.cos(rad)}%`, top: `${50 + ORBIT_RADIUS * Math.sin(rad)}%` }}
            >
              <div className={`relative flex flex-col items-center ${counter}`}>
                <span className="flex aspect-square w-full items-center justify-center rounded-[22%] border border-[#eef1ef] bg-white shadow-[0_6px_16px_rgba(7,7,14,0.08)]">
                  <svg viewBox="0 0 24 24" className="w-[48%] text-brand-600" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={ORBIT_ICONS[label]} />
                  </svg>
                </span>
                <span className="absolute top-full mt-[6px] text-[10px] font-semibold whitespace-nowrap text-[#6b6b70] sm:text-[13px] lg:text-[15px]">{label}</span>
              </div>
            </div>
          )
        })}
      </div>
      <div className="absolute left-1/2 top-1/2 aspect-square w-[20%] -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 rounded-full bg-brand-600/30 motion-safe:animate-[hub-pulse_2.4s_ease-out_infinite]" />
        <span className="relative flex size-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_40%,#123a2b,#07140f_70%)] shadow-[0_12px_30px_rgba(7,7,14,0.25)]">
          <span className="relative block aspect-[37/32] w-[44%] overflow-hidden">
            <img alt="" src={logo} className="absolute left-[-15.58%] top-[-83.91%] h-[276.93%] w-[263.15%] max-w-none" />
          </span>
        </span>
      </div>
    </div>
  )
}

function Ecosystem() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto flex max-w-[1437px] flex-col items-center gap-[41px] px-[16px] py-[48px] lg:flex-row lg:justify-center xl:py-[72px]">
        <div className="flex max-w-[571px] flex-col items-center text-center lg:items-start lg:text-left">
          <Eyebrow>What you can do with payyme</Eyebrow>
          <h2 className="pt-[16px] text-[34px] leading-[1.36] font-black text-[#07070e] md:text-[48px]">
            Manage payments from <span className="text-brand-600">request</span> to <span className="text-brand-600">receipt</span>
          </h2>
          <p className="mt-[16px] text-[16px] leading-[1.5] text-[rgba(7,7,14,0.5)]">Track transfers, manage requests and review disputes from your account.</p>
        </div>
        <EcosystemOrbit />
      </div>
    </section>
  )
}

function Wallet() {
  return (
    <section id="wallet" className="mx-auto mt-[64px] flex max-w-[1199px] scroll-mt-[24px] flex-col px-[16px] py-[48px] xl:mt-[151px] xl:px-0">
      <div className="flex flex-col gap-[28px]">
        <Eyebrow>The Wallet</Eyebrow>
        <div className="flex flex-col gap-[12px]">
          <H2 className="max-w-[729px] font-black text-white">
            See your wallet balance and <span className="text-brand-600">funds held in escrow</span>
          </H2>
          <p className="max-w-[687px] text-[16px] leading-[29.25px] text-white/59">
            See your available balance, the amount held in escrow, your daily limits and your transaction history.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-[12px] sm:grid-cols-[257.6px_257.6px]">
          {WALLET_FEATURES.map((f, i) =>
            f ? (
              <li key={f} className="flex items-center gap-[8px] text-[14px] leading-[20px] text-white/60">
                <img alt="" src={walletCheck} className="size-[14px]" />
                {f}
              </li>
            ) : (
              <li key={`gap-${i}`} aria-hidden />
            ),
          )}
        </ul>
      </div>
    </section>
  )
}

function MovingMoney() {
  return (
    <section id="payments" className="relative scroll-mt-[24px] overflow-hidden bg-[#f7f7fa]">
      <div className="relative mx-auto max-w-[1440px] px-[16px] pt-[64px] pb-[48px] xl:h-[605px] xl:px-[120px]">
        <div className="absolute left-[1195.61px] top-[-33.63px] hidden size-[279.786px] items-center justify-center xl:flex">
          <div className="relative size-[201.776px] rotate-[56.34deg]">
            <div className="absolute inset-[0_2.45%_9.55%_2.45%]">
              <img alt="" src={moneyStarA} className="block size-full max-w-none" />
            </div>
          </div>
        </div>
        <div className="absolute left-[701.94px] top-[439.95px] hidden size-[277.896px] items-center justify-center xl:flex">
          <div className="relative size-[201.776px] rotate-[31.87deg]">
            <div className="absolute inset-[0_2.45%_9.55%_2.45%]">
              <img alt="" src={moneyStarB} className="block size-full max-w-none" />
            </div>
          </div>
        </div>

        <div className="relative flex max-w-[691px] flex-col gap-[28px]">
          <Eyebrow>— Moving Money</Eyebrow>
          <div className="flex flex-col gap-[8px]">
            <H2 className="text-[#07070e]">
              Send it. Request it. <span className="text-brand">Keep it moving.</span>
            </H2>
            <p className="max-w-[623px] text-[16px] leading-[1.5] text-[rgba(7,7,14,0.5)]">
              Follow a payment from the initial request through confirmation to the receipt.
            </p>
          </div>
          <ol className="flex flex-col gap-[8px]">
            {MONEY_STEPS.map(([n, label, detail], i) => (
              <li
                key={n}
                className={`flex items-center gap-[16px] rounded-[12px] px-[16px] py-[12px] ${
                  i === 0 ? 'bg-[#07070e] drop-shadow-[0px_10px_7.5px_rgba(0,0,0,0.1)]' : ''
                }`}
              >
                <span className={`text-[12px] leading-[16px] font-semibold ${i === 0 ? 'text-brand' : 'text-[rgba(7,7,14,0.5)]'}`}>{n}</span>
                <span className="flex flex-col">
                  <span className={`text-[11px] leading-[16.5px] font-semibold tracking-[1.1px] uppercase ${i === 0 ? 'text-white' : 'text-[rgba(7,7,14,0.5)]'}`}>
                    {label}
                  </span>
                  <span className={`text-[14px] leading-[20px] ${i === 0 ? 'text-white/70' : 'text-[rgba(7,7,14,0.4)]'}`}>{detail}</span>
                </span>
                {i === 0 && <span className="ml-auto size-[6px] rounded-full bg-brand" />}
              </li>
            ))}
          </ol>
        </div>

        <div className="absolute left-[843px] top-[64px] hidden h-[573px] w-[506px] overflow-hidden xl:block">
          <img alt="" src={moneySilver} className="absolute left-0 top-[4.13px] h-[1024.267px] w-[506.213px] max-w-none" />
          <div
            className="absolute left-[27px] top-[25.6px] h-[981.934px] w-[453.815px]"
            style={{
              maskImage: `url("${moneyMask}")`,
              WebkitMaskImage: `url("${moneyMask}")`,
              maskSize: '451.398px 976.826px',
              WebkitMaskSize: '451.398px 976.826px',
              maskPosition: '1.477px 2.109px',
              WebkitMaskPosition: '1.477px 2.109px',
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat',
            }}
          >
            <img alt="" src={moneyScreen} className="absolute inset-0 size-full max-w-none object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Escrow() {
  return (
    <section id="escrow" className="mx-auto mt-[64px] max-w-[1113px] scroll-mt-[24px] px-[16px] py-[48px] xl:mt-[64px] xl:px-0">
      <div className="flex flex-col items-center gap-[28px] text-center">
        <Eyebrow>— Escrow</Eyebrow>
        <div className="flex flex-col items-center gap-[12px]">
          <H2 className="text-white">
            Don&apos;t just move money. Move it with <span className="text-brand">confidence.</span>
          </H2>
          <p className="max-w-[803px] text-[18px] leading-[29.25px] text-white/75">
            Keep funds protected until the agreed transaction is completed and approved. Both parties get transparency — only the right outcome unlocks
            the money.
          </p>
        </div>
      </div>
      <div className="mt-[39px] flex flex-col items-center gap-[48px] lg:flex-row lg:justify-center lg:gap-[64px]">
        <ol className="flex w-full max-w-[527.2px] flex-col">
          {ESCROW_STEPS.map(([label, state], i) => (
            <li key={label} className="flex gap-[16px]">
              <span className="flex flex-col items-center">
                <span
                  className={`flex size-[32px] items-center justify-center rounded-full text-[12px] leading-[16px] font-bold ${
                    state === 'done'
                      ? 'bg-brand'
                      : state === 'current'
                        ? 'border-[1.6px] border-brand bg-[rgba(0,168,107,0.2)] text-white/40'
                        : 'border-[0.8px] border-white/15 bg-white/8 text-white/40'
                  }`}
                >
                  {state === 'done' ? <img alt="" src={escrowCheck} className="size-[12px]" /> : i + 1}
                </span>
                {i < ESCROW_STEPS.length - 1 && <span className={`h-[24px] w-px ${state === 'done' ? 'bg-[rgba(0,168,107,0.4)]' : 'bg-white/10'}`} />}
              </span>
              <span
                className={`pt-[6px] pb-[16px] text-[14px] leading-[20px] ${
                  state === 'done' ? 'text-brand' : state === 'current' ? 'font-semibold text-white' : 'text-white/30'
                }`}
              >
                {label}
              </span>
            </li>
          ))}
        </ol>
        <img alt="" src={escrowCard} className="h-auto w-[400px] max-w-full" />
      </div>
    </section>
  )
}

function Everyday() {
  return (
    <section id="bills" className="mt-[64px] scroll-mt-[24px] border-y border-white/10 xl:mt-[89px]">
      <div className="mx-auto max-w-[1118.4px] px-[16px] py-[88px] xl:px-0">
        <Eyebrow>More Than Payments</Eyebrow>
        <H2 className="pt-[16px] text-[#efefef]">
          The everyday things around your money, <span className="text-brand">handled too.</span>
        </H2>
        <div className="mt-[56px] grid gap-[20px] sm:grid-cols-2 lg:grid-cols-3">
          {EVERYDAY.map((c) => (
            <div key={c.title} className="flex min-h-[179.1px] flex-col rounded-[16.815px] border-[0.841px] border-white/80 bg-white/5 p-[25.222px]">
              <c.Icon size={30} className="text-brand" />
              <p className={`text-[#f8f8f8] font-medium ${c.big ? 'pt-[16px] text-[16px] leading-[24px]' : 'pt-[12px] text-[14px] leading-[20px]'}`}>{c.title}</p>
              <p className={`text-white/50 ${c.big ? 'pt-[8px] text-[14px] leading-[22.75px]' : 'pt-[4px] text-[12px] leading-[16px]'}`}>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Branches() {
  return (
    <section id="teams" className="mx-auto mt-[64px] max-w-[1111.2px] scroll-mt-[24px] px-[16px] xl:mt-[23px] xl:px-0">
      <div className="flex flex-col items-center gap-[28px] text-center">
        <Eyebrow>For Businesses</Eyebrow>
        <div className="flex flex-col items-center gap-[8px]">
          <H2 className="font-black text-white">Your branch and employees</H2>
          <p className="text-[16px] leading-[1.5] text-white/50">Manage branches, assign team permissions and review transactions from one business account.</p>
        </div>
      </div>
      <div className="mt-[32px] flex flex-col items-center gap-[48px] lg:flex-row lg:justify-between">
        <div className="flex w-full max-w-[527.2px] flex-col gap-[24px]">
          {BRANCH_TREE.map(([label, note], i) => (
            <div key={label} className="flex items-center gap-[12px]" style={{ paddingLeft: i * 20 }}>
              {i > 0 && <span className="h-px w-[16px] shrink-0 bg-white/15" />}
              <div className="flex flex-1 items-center gap-[8px] rounded-[12px] border-[0.8px] border-white/8 bg-white/5 px-[16px] py-[14px]">
                <span className="size-[6px] rounded-full bg-brand" />
                <span className="text-[14px] leading-[20px] font-semibold text-white">{label}</span>
                <span className="pl-[4px] text-[12px] leading-[16px] text-white/35">{note}</span>
              </div>
            </div>
          ))}
        </div>
        <img alt="" src={branchMockup} className="h-auto w-[480px] max-w-full" />
      </div>
    </section>
  )
}

function Analytics() {
  return (
    <section id="analytics" className="mt-[64px] scroll-mt-[24px] bg-white xl:mt-[183px]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[40px] px-[16px] pt-[64px] lg:flex-row lg:items-end lg:justify-between xl:h-[621px] xl:pl-[127px] xl:pr-[119px]">
        <div className="flex max-w-[664px] flex-col gap-[32px] pb-[48px] lg:self-center lg:pb-0">
          <div className="flex flex-col">
            <Eyebrow>— Reports</Eyebrow>
            <H2 className="mt-[8px] font-black text-[#07070e]">
              Compare income, spending and branch <span className="text-brand-600">performance</span>
            </H2>
            <p className="mt-[8px] max-w-[555px] text-[16px] leading-[1.5] text-[rgba(7,7,14,0.5)]">
              Review income and expenses, compare branches and filter transactions by period.
            </p>
          </div>
          <div className="grid gap-[12px] sm:grid-cols-[257.6px_257.6px]">
            {REPORTS.map(([ItemIcon, label]) => (
              <div key={label} className="flex items-center gap-[8px] rounded-[12px] border-[0.8px] border-[#e8e8f0] bg-white px-[12px] py-[10px]">
                <span className="flex size-[24px] items-center justify-center rounded-[8px] bg-[rgba(0,168,107,0.1)] text-brand">
                  <ItemIcon size={14} />
                </span>
                <span className="text-[14px] leading-[20px] text-[rgba(11,28,48,0.7)]">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <img alt="" src={analyticsPhone} className="h-auto w-[506px] max-w-full" />
      </div>
    </section>
  )
}

function Disputes() {
  return (
    <section id="disputes" className="mx-auto mt-[64px] flex max-w-[1196px] scroll-mt-[24px] flex-col items-center gap-[48px] px-[16px] lg:flex-row lg:gap-[75px] xl:mt-[88px] xl:px-0">
      <img alt="" src={disputeMockup} className="h-auto w-[533px] max-w-full" />
      <div className="flex max-w-[588px] flex-col gap-[32px]">
        <div className="flex flex-col gap-[28px]">
          <Eyebrow>— Dispute Centre</Eyebrow>
          <div className="flex flex-col gap-[12px]">
            <H2 className="font-black text-white">Report a problem with a payment</H2>
            <p className="text-[16px] leading-[1.5] text-white/50">Open a dispute, upload evidence and follow its status while the support team reviews it.</p>
          </div>
        </div>
        <ol className="flex flex-col gap-[12px]">
          {DISPUTE_STEPS.map((s, i) => (
            <li key={s} className="flex items-center gap-[16px]">
              <span className="flex size-[32px] items-center justify-center rounded-full border-[0.8px] border-white/15 bg-white/8 text-[12px] font-bold text-white/50">
                0{i + 1}
              </span>
              <span className="text-[14px] leading-[20px] text-white/60">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Security() {
  return (
    <section id="security" className="mx-auto mt-[64px] flex max-w-[1195px] scroll-mt-[24px] flex-col items-center gap-[48px] px-[16px] lg:flex-row lg:justify-between xl:mt-[89px] xl:px-0">
      <div className="flex max-w-[587px] flex-col gap-[32px]">
        <div className="flex flex-col gap-[28px]">
          <Eyebrow>— Security</Eyebrow>
          <div className="flex flex-col gap-[8px]">
            <H2 className="text-white">
              Keeps your financial activity <span className="text-brand">protected.</span>
            </H2>
            <p className="text-[18px] leading-[29.25px] text-white/50">Manage sign-in methods, trusted devices and account verification.</p>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-[12px] sm:grid-cols-[257.6px_257.6px]">
          {SECURITY.map(([ItemIcon, label]) => (
            <li key={label} className="flex items-center gap-[8px] text-[14px] leading-[20px] text-white/50">
              <ItemIcon size={18} className="shrink-0 text-brand" />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <img alt="" src={securityMockup} className="h-auto w-[533px] max-w-full" />
    </section>
  )
}

function Overview() {
  return (
    <section id="dashboard" className="mt-[64px] bg-white xl:mt-[89px]">
      <div className="mx-auto flex max-w-[1118.4px] flex-col items-center px-[16px] py-[96px] text-center xl:px-0">
        <Eyebrow>— The PayyMe Experience</Eyebrow>
        <h2 className="pt-[16px] text-[34px] leading-[1.5] font-semibold text-[#07070e] md:text-[48px]">Everything that matters from one dashboard</h2>
        <p className="text-[16px] leading-[32.5px] text-[rgba(7,7,14,0.5)]">See your available balance, escrow funds and recent payments at a glance.</p>
        <img alt="" src={dashboard} className="mt-[32px] h-auto w-full max-w-[1118.4px]" />
      </div>
    </section>
  )
}

export default function Products() {
  return (
    <PageShell>
      <Hero />
      <Ecosystem />
      <Wallet />
      <MovingMoney />
      <Escrow />
      <Everyday />
      <Branches />
      <Analytics />
      <Disputes />
      <Security />
      <Overview />
    </PageShell>
  )
}
