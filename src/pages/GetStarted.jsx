import PageShell from '../components/PageShell.jsx'
import StoreButtons from '../components/StoreButtons.jsx'
import googlePlay from '../assets/home/download-google-play.png'
import appStore from '../assets/home/download-app-store.png'
import businessPhoto from '../assets/get-started/business-photo.png'
import individualPhone from '../assets/get-started/individual-phone.png'

// "Open Account with PayyMe" lands here: one card per kind of account, each
// pointing at the app stores. Mobile follows the Figma frame; desktop sets the
// two cards side by side.
function AppBadge({ className }) {
  return <span className={`w-fit rounded-[6.4px] px-[9.6px] py-[4.8px] text-[14.4px] leading-[1.5] font-medium text-[#18b173] ${className}`}>PayyMe App</span>
}

const storeButtons = 'h-[42.083px] w-[147.291px] xl:h-[50px] xl:w-[175px]'

export default function GetStarted() {
  return (
    <PageShell>
      <section className="mx-auto grid max-w-[1199px] items-start gap-[48px] px-[16px] pt-[24px] xl:mt-[56px] xl:grid-cols-2 xl:gap-[32px] xl:px-0 xl:pt-0">
        <div className="flex flex-col gap-[24px]">
          <img alt="A PayyMe business customer holding the app" src={businessPhoto} className="aspect-[588/406] w-full rounded-[16px] object-cover" />
          <div className="flex flex-col gap-[18px] rounded-[16px] bg-[#004318] p-[24px] xl:p-[40px]">
            <h1 className="max-w-[302px] text-[28px] leading-[36px] font-semibold text-[#fffffe] xl:max-w-none xl:text-[40px] xl:leading-[1.2]">PayyMe for businesses</h1>
            <AppBadge className="bg-[#f2f8e2]" />
            <p className="max-w-[440px] text-[16px] leading-[25px] text-[#fffffe]">
              Use PayyMe to accept customer payments, manage expense and pay suppliers from your business account.
            </p>
            <StoreButtons googlePlay={googlePlay} appStore={appStore} className="flex-wrap gap-[7.417px]" buttonClassName={storeButtons} />
          </div>
        </div>

        <div className="flex flex-col gap-[18px] overflow-hidden rounded-[16px] bg-[#f2f8e2] px-[24px] pt-[24px] xl:h-full xl:px-[40px] xl:pt-[40px]">
          <h2 className="max-w-[302px] text-[28px] leading-[36px] font-semibold text-[#18b173] xl:max-w-none xl:text-[40px] xl:leading-[1.2]">PayyMe for individuals</h2>
          <AppBadge className="bg-[#dde8bc]" />
          <p className="max-w-[440px] text-[16px] leading-[25px] text-black">
            Send and receive money, Request payment, Split bills, pay bills and check your transaction history in the PayyMe app.
          </p>
          <StoreButtons googlePlay={googlePlay} appStore={appStore} className="flex-wrap gap-[7.417px]" buttonClassName={storeButtons} />
          <div className="mt-auto flex h-[300px] justify-center overflow-hidden xl:h-[420px]">
            <img alt="The PayyMe app on a phone" src={individualPhone} className="h-full w-auto max-w-none object-cover" />
          </div>
        </div>
      </section>
    </PageShell>
  )
}
