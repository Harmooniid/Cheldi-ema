import {IconLove} from "../components"

const StorySection = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-white px-[38px] pb-[95px] pt-[121px]">
      <div className="bg-[url(/src/assets/bg-love-story.webp)] bg-base-pink bg-cover bg-no-repeat w-full rounded-full pt-[66px] pb-[117px] px-4">
        <h1 className="font-higuen text-[42px] text-base-orange text-center leading-tight mb-[33px]">
          Kisah <br /> Cinta
        </h1>
        <div className="flex flex-col items-center justify-center">
          <div className="flex justify-center w-full gap-3">
            <div className="flex-1"></div>
            <div className="px-2 flex flex-col items-center relative">
              <div className="absolute -mt-2">
                <IconLove />
              </div>
              <div className="w-[4px] bg-base-orange h-full"></div>
            </div>
            <div className="flex-1 flex flex-col gap-1 pb-6 -mt-3">
              <h1 className="font-bold text-[15px]">Pertemuan</h1>
              <h2 className="text-[9px] font-semibold">11 Juli 2023</h2>
              <p className="text-[8px]">
                Berawal dari dikenalkan oleh guru di pondok pesantren. dan kami
                langsung komunikasi lewat whatsapp.. Qodarullah..
                Alhamdulillah.. Tak lama hati kami langsung merasa srek dan
                cocok.
              </p>
            </div>
          </div>
          <div className="flex justify-center w-full gap-3">
          <div className="flex-1 flex flex-col gap-1 text-end pb-6 -mt-3">
              <h1 className="font-bold text-[15px]">Pendekatan</h1>
              <h2 className="text-[9px] font-semibold">24 September 2023</h2>
              <p className="text-[8px]">
              Pertemuan pertama kami dirumah. Alhamdulillah diterima baik oleh keluarga dan kami berniat untuk ke
jenjang yang lebih serius dan membicarakan soal lamaran.
              </p>
            </div>
            <div className="px-2 flex flex-col items-center relative">
              <div className="absolute -mt-2">
                <IconLove />
              </div>
              <div className="w-[4px] bg-base-orange h-full"></div>
            </div>
            <div className="flex-1"></div>
          </div>
          <div className="flex justify-center w-full gap-3">
            <div className="flex-1"></div>
            <div className="px-2 flex flex-col items-center relative">
              <div className="absolute -mt-2">
                <IconLove />
              </div>
              <div className="w-[4px] bg-base-orange h-full"></div>
              <div className="-mt-2">
                <IconLove />
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-1 pb-6 -mt-3">
              <h1 className="font-bold text-[15px]">Lamaran</h1>
              <h2 className="text-[9px] font-semibold">26 November 2023</h2>
              <p className="text-[8px]">
              Alhamdulillah kami sudah lamaran dan berniat tidak berlama-lama untuk menikah.
Pertemuan yang singkat tapi alhamdulillah.. Semoga kebahagiaan selalu menyertai kami, aamiin..
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col text-center mt-3 gap-2">
          <h1 className="font-bold text-[15px]">Harapan Kami</h1>
          <p className="text-[8px]">Semoga setiap langkah yang diambil selalu dipenuhi oleh keberkahan dan kebahagiaan, serta diberikan kelancaran dalam segala urusan. Semoga pernikahan ini menjadi permulaan dari petualangan yang penuh cinta, saling pengertian, dan kebersamaan yang tak terpisahkan. Aamiin.</p>
        </div>
      </div>
    </div>
  )
}

export default StorySection
