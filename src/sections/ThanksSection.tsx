import {bgGradient, bgThanks, closingAssets} from "../assets"

const ThanksSection = () => {
  return (
    <div className="w-full h-screen h-[100dvh] flex-shrink-0 flex flex-col justify-between relative pt-8 overflow-hidden">
      <img
        src={bgThanks}
        alt=""
        className="absolute top-36 right-0 z-10 pointer-events-none"
      />
      <div className="flex flex-col justify-center gap-2.5 items-center w-full relative z-20 px-4 flex-shrink-0">
        <p className="text-center max-w-[286px] text-[9px] leading-relaxed">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
        </p>
        <h3 className="text-base-font font-bold text-[9px] mt-1">
          KAMI YANG BERBAHAGIA
        </h3>
        <div className="flex flex-col items-center">
          <h1 className="text-base-orange font-higuen font-bold text-invite-title leading-[0.95]">
            Cheldi
          </h1>
          <h1 className="text-base-orange font-higuen font-bold text-invite-title leading-[0.95]">
            &
          </h1>
          <h1 className="text-base-orange font-higuen font-bold text-invite-title leading-[0.95]">
            Ng. Ema
          </h1>
        </div>
      </div>

      <div className="relative w-full flex-1 min-h-0 flex items-end justify-center mt-2">
        <img
          src={closingAssets}
          alt="Cheldi & Ng. Ema"
          className="w-full h-full max-h-full object-contain object-bottom block relative z-20 drop-shadow-[0_12px_18px_rgba(92,52,24,0.18)]"
        />
        <img
          src={bgGradient}
          alt=""
          className="absolute bottom-0 left-0 w-full block pointer-events-none z-10"
        />
      </div>

      <div className="bg-white w-full flex-shrink-0 relative z-20">
        <div className="w-full flex flex-col justify-center py-4 px-4 items-center text-base-orange">
          <h1 className="text-[20px] font-higuen text-center leading-snug">
            Wassalamu’alaikum <br /> Warahmatullahi Wabarakatuh
          </h1>
        </div>
      </div>
    </div>
  )
}
export default ThanksSection
