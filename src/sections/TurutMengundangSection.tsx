import {IconLove} from "../components"

const TURUT_MENGUNDANG_LIST = [
  "Keluarga Kedua Mempelai",
  "Keluarga Besar Pesantren Manbaul Huda",
  "Keluarga Besar Aki Bakri Family Bndg/Tsik/Ciamis",
  "Alumni Manbaul Huda (Hamada)",
  "Pengurus Pa/Pi",
  "Nurul, Roroh & Haolatul Mubarokah Teti & Ike",
  "RC 10 Putri",
]

const TurutMengundangSection = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-white px-[38px] pb-[95px] pt-[121px]">
      <div className="bg-[url(/src/assets/bg-love-story.webp)] bg-base-pink bg-cover bg-no-repeat w-full rounded-full pt-[66px] pb-[117px] px-5 text-base-font flex flex-col items-center">
        <h1 className="font-higuen text-[34px] text-base-orange text-center leading-tight mb-4 w-full">
          <span className="block font-higuen">Turut</span>
          <span className="block font-higuen">Mengundang</span>
        </h1>

        <div className="flex items-center justify-center gap-3 w-full max-w-[160px] mx-auto mb-6">
          <div className="h-[1px] flex-1 bg-base-orange/40" />
          <IconLove />
          <div className="h-[1px] flex-1 bg-base-orange/40" />
        </div>

        <ol className="flex flex-col items-center text-center gap-2.5 text-[11px] font-medium leading-relaxed px-2">
          {TURUT_MENGUNDANG_LIST.map((item, index) => (
            <li key={item} className="max-w-[235px]">
              <span className="text-base-orange font-bold mr-1">
                {index + 1}.
              </span>
              {item}
            </li>
          ))}
        </ol>

        <div className="flex items-center justify-center gap-3 w-full max-w-[120px] mx-auto mt-7 mb-4">
          <div className="h-[1px] flex-1 bg-base-orange/40" />
          <IconLove />
          <div className="h-[1px] flex-1 bg-base-orange/40" />
        </div>

        <p className="text-[9px] text-center text-base-font/80 px-4 leading-relaxed">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
        </p>
      </div>
    </div>
  )
}

export default TurutMengundangSection
