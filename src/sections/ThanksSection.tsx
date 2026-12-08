import {bgGradient, bgThanks, closingAssets} from "../assets"

const ThanksSection = () => {
  return (
    <div className="w-full min-h-screen flex flex-col justify-between relative pt-12 overflow-hidden">
      <img src={bgThanks} alt="" className="absolute top-48 right-0 z-10 pointer-events-none" />
      <div className="relative w-full flex-1 flex items-center justify-between flex-col gap-4">
        <div className="flex flex-col justify-center gap-4 items-center w-full relative z-20 px-4">
          <p className="text-center max-w-[286px] text-[9px] mb-2 leading-relaxed">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
          </p>
          <h3 className="text-base-font font-bold text-[9px]">
            KAMI YANG BERBAHAGIA
          </h3>
          <div className="flex flex-col gap-1 items-center ">
            <h1 className="text-base-orange font-higuen font-bold text-invite-title leading-none">
              Cheldi
            </h1>
            <h1 className="text-base-orange font-higuen font-bold text-invite-title leading-none">
              &
            </h1>
            <h1 className="text-base-orange font-higuen font-bold text-invite-title leading-none">
              Ng. Ema
            </h1>
          </div>
        </div>
        <div className="relative w-full flex items-end justify-center -mt-12">
          <img
            src={closingAssets}
            alt=""
            className="max-h-[54vh] w-auto max-w-full object-contain object-bottom relative z-20 drop-shadow-[0_12px_18px_rgba(92,52,24,0.18)]"
          />
          <img src={bgGradient} alt="" className="absolute bottom-0 left-0 w-full pointer-events-none" />
        </div>
      </div>
      <div className="bg-white bottom-0 z-0 w-full">
        <div className="w-full h-full relative flex flex-col justify-center py-[20px] items-center text-base-orange gap-2">
          <h1 className="text-[21px] font-higuen text-center">
            Wassalamu’alaikum <br /> Warahmatullahi Wabarakatuh
          </h1>
        </div>
      </div>
    </div>
  )
}
export default ThanksSection
