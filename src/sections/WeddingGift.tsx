import { FC } from "react"
import {IconGift} from "../components"

interface ICopyText{
  copyText:(customText?: string)=>void
}

const DANA_NUMBER = "085794303583"
const GIFT_ADDRESS =
  "Bojong, Desa Bojong RT.03 RW.08, Kec. Parigi, Kab. Pangandaran"

const WeddingGift:FC<ICopyText> = ({copyText}) => {
  return (
    <div className="flex items-center justify-center bg-white pb-[60px] px-[39px]">
      <div className="bg-base-pink pt-[34px] pb-[37px] px-5 w-full flex flex-col items-center justify-center rounded-[25px]">
        <div className="flex flex-col gap-[13px] items-center justify-center">
          <IconGift />
          <h1 className="font-higuen text-base-orange text-[34px]">
            Amplop Digital
          </h1>
          <p className="text-center text-[9px] text-base-font max-w-[90%]">
            Bagi keluarga dan sahabat yang ingin mengirimkan hadiah, silahkan
            mengirimkannya melalui :
          </p>
        </div>
        <div className="flex flex-col items-center justify-center mt-4">
          <div className="text-[10px]">Dana</div>
          <div className="text-[14px] font-bold" id="copyDiv">{DANA_NUMBER}</div>
          <div className="font-bold italic text-[9px] mb-3">An. Ema Nurhamidah / Cheldi</div>
          <button
            onClick={() => copyText(DANA_NUMBER)}
            className="outline-none focus:outline-none uppercase font-bold text-white text-center text-[9px] bg-base-orange px-5 py-1 rounded-[5px]"
          >
            salin
          </button>
        </div>

        <div className="w-full max-w-[200px] h-[1px] bg-base-orange/25 my-6" />

        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="font-higuen text-base-orange text-[22px] mb-1">
            Kirim Hadiah Fisik
          </h2>
          <p className="text-[10px] text-base-font max-w-[220px] leading-relaxed mb-3">
            {GIFT_ADDRESS}
          </p>
          <button
            onClick={() => copyText(GIFT_ADDRESS)}
            className="outline-none focus:outline-none uppercase font-bold text-white text-center text-[9px] bg-base-orange px-5 py-1 rounded-[5px]"
          >
            salin alamat
          </button>
        </div>
      </div>
    </div>
  )
}

export default WeddingGift
