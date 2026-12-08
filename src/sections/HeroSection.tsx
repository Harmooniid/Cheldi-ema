import {FC} from "react"
import {bgGradient, flower1, flower2, flower3, heroAssets} from "../assets"
import {IconChevron} from "../components"
interface IHeroSectionProps {
  name: string
  openInvitation: () => void
}
const HeroSection: FC<IHeroSectionProps> = ({name,openInvitation}) => {
  return (
    <div className="w-full h-full flex-shrink-0 flex flex-col justify-between relative snap-section overflow-hidden">
      <img src={flower2} alt="" className="absolute top-0 right-0 z-20 w-[260px] pointer-events-none" />
      <div className="relative w-full flex-1 min-h-0 flex items-center justify-between flex-col pt-16">
        <div className="flex flex-col justify-center gap-3 items-center w-full relative z-50 flex-shrink-0">
          <h3 className="text-base-font text-invite">THE WEDDING OF</h3>
          <div className="flex flex-col gap-none items-center ">
            <h1 className="text-base-orange font-higuen font-bold text-invite-title leading-none">Cheldi</h1>
            <h1 className="text-base-orange font-higuen font-bold text-invite-title leading-none">&</h1>
            <div className="flex flex-col items-end">
              <h1 className="text-base-orange font-higuen font-bold text-invite-title leading-none">Ng. Ema</h1>
              <h2 className="text-base-font text-invite mt-1">30.12.2026</h2>
            </div>
          </div>
        </div>
        <div className="relative w-full flex-1 min-h-0 flex items-end justify-center -mt-6">
          <img
            src={heroAssets}
            alt=""
            className="max-h-full w-auto max-w-full object-contain object-bottom relative z-50 drop-shadow-[0_12px_18px_rgba(92,52,24,0.18)]"
          />
          <img src={bgGradient} alt="" className="absolute bottom-0 left-0 w-full pointer-events-none"/>
        </div>
      </div>
      <div className="bg-white bottom-0 z-0 w-full flex-shrink-0">
        <div className="w-full h-full relative flex flex-col justify-center gap-[14px] py-[20px] items-center text-base-font">
          {!!name && (
            <div className="flex flex-col justify-center items-center">
              <h1 className="text-[12px]">Kepada Yth. Bapak/Ibu/Saudara/i</h1>
              <h2 className="text-[26px] text-base-font font-higuen">{name}</h2>
            </div>
          )}
          <button className="flex flex-col outline-none focus:outline-none justify-center gap-2 items-center" onClick={openInvitation}>
            <span className="text-[9px] uppercase font-bold">Buka Undangan</span>
            <div className="animate-bounce">
              <IconChevron />
            </div>
          </button>
          <img src={flower3} alt="" className="absolute bottom-0 left-0 -z-10 w-[140px]" />
          <img src={flower1} alt="" className="absolute bottom-0 right-0 -z-10 w-[140px]" />
        </div>
      </div>
    </div>
  )
}

export default HeroSection
