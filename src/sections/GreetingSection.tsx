import {menIllustration,womenIllustration} from "../assets"

const GreetingSection = () => {
  return (
    <div className='px-4 py-16 bg-gradient-to-b from-base-pink via-transparent to-transparent snap-section'>
        <div className="flex flex-col items-center justify-center text-center mb-10 gap-3">
            <h1 dir="rtl" className="font-arabic font-bold text-base-orange text-[24px] leading-relaxed">
              السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ
            </h1>
            <p className="text-base-font text-[9px] max-w-[305px] leading-relaxed">Dengan memohon rahmat Allah Subhanahu Wata'ala dan dengan segenap kerendahan hati, perkenankanlah kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami :</p>
        </div>
        <div className='px-[18px] py-20 bg-white max-w-[90%] mx-auto rounded-full shadow-lg flex flex-col items-center justify-center'>
          <div className="text-center text-base-font mb-[46px]">
            <img src={menIllustration} alt="" />
            <div className="-mt-12">
              <h1 className="font-higuen text-[26px]">Cheldi Nursalsabil</h1>
              <h2 className="text-[9px]">Putra Tunggal <br /> Keluarga Bp. Hidayat Zakaria (Alm) <br /> & Ibu Yati Suryati</h2>
            </div>
          </div>
          <div className="text-[72px] text-base-orange font-higuen">&</div>
          <div className="text-center text-base-font mb-[46px]">
            <img src={womenIllustration} alt="" />
            <div className="-mt-12">
              <h1 className="font-higuen text-[26px]">Ng. Ema Nurhamidah</h1>
              <h2 className="text-[9px]">Putri Bungsu dari 2 bersaudara <br /> Keluarga Bp. Saji <br /> & Ibu Oneng</h2>
            </div>
          </div>
        </div>
    </div>
  )
}

export default GreetingSection;