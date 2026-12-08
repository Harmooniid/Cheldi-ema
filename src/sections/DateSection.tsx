import { FC } from "react"

const DateSection:FC = ({}) => {
  return (
    <div className="px-[30px] bg-white pb-[52px] pt-20 flex flex-col items-center justify-center text-center gap-[48px]">
      <div className="flex flex-col items-center gap-2.5">
        <h1 className="font-higuen text-[38px] text-base-font leading-tight">
          Akad Nikah & Resepsi
        </h1>
        <p className="text-[9px] text-base-font">
          Yang Insya Allah akan dilaksanakan pada :
        </p>
      </div>
      <div className="w-full rounded-2xl bg-[url(/src/assets/section-bg-2-illustration.webp)] bg-cover bg-no-repeat py-6 px-4 flex flex-col items-center justify-center gap-3.5 text-base-orange">
        <h2 className="font-higuen text-[18px] tracking-widest leading-none">2026</h2>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full my-1">
          <div className="text-[20px] font-higuen leading-none text-right pr-3.5 -translate-y-[1px]">
            Rabu
          </div>
          <div className="flex items-center justify-center gap-3.5">
            <div className="w-[1.5px] flex-shrink-0 h-[42px] bg-base-orange"></div>
            <span className="text-[54px] font-higuen leading-none -translate-y-[6px]">30</span>
            <div className="w-[1.5px] flex-shrink-0 h-[42px] bg-base-orange"></div>
          </div>
          <div className="text-[20px] font-higuen leading-none text-left pl-3.5 -translate-y-[1px]">
            Desember
          </div>
        </div>
        <div className="text-[15px] tracking-wide leading-none flex items-center justify-center">
          <span className="font-higuen">08.00 WIB</span>
          <span className="mx-1.5 leading-none">-</span>
          <span className="font-higuen">Selesai</span>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-[30px] w-full">
        <div className="flex flex-col items-center gap-1">
          <div className="font-bold text-base-font text-[9px]">Bertempat di:</div>
          <div className="font-bold text-base-font text-[14px] leading-snug">
            Rumah Mempelai
          </div>
          <div className="text-base-font text-[9px] max-w-[230px] leading-relaxed">
            Bojong, Desa Bojong RT.03 RW.08, Kec. Parigi, Kab. Pangandaran
          </div>
        </div>
        <iframe
          src="https://maps.google.com/maps?q=-7.6398129,108.5512306&z=15&output=embed"
          width="325"
          height="206"
          className="w-full max-w-[325px]"
          style={{border:0, borderRadius: 15}}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <a target="_blank" rel="noreferrer" href="https://maps.app.goo.gl/z7LRCQbQUU49gGpC8?g_st=aw" className="outline-none focus:outline-none uppercase font-bold text-white text-center text-[9px] bg-base-orange px-5 py-2.5 rounded-[5px]">
            Lihat Lokasi
        </a>
      </div>
    </div>
  )
}

export default DateSection
