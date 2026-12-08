import {FC} from "react"
import {ITimeLeft} from "../Hooks"

export interface ICountdownSection {
  timeLeft: ITimeLeft
}

const CountdownSection: FC<ICountdownSection> = ({timeLeft}) => {
  return (
    <div className="flex justify-center items-center w-full bg-[url(/src/assets/section-bg-1-illustration.webp)] bg-cover bg-no-repeat">
      <div className="flex items-center flex-col gap-5 pt-[38px] pb-[23px]">
        <h1 className="text-[26px] text-base-font font-higuen">
          Menuju Hari Bahagia
        </h1>

        <div className="flex items-start gap-2.5 bg-white px-7 pt-2 pb-4 rounded-full justify-center text-base-orange">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[42px] leading-none font-higuen">
              {timeLeft.days > 9 ? timeLeft.days : `0${timeLeft.days}`}
            </h1>
            <h3 className="text-xs leading-none mt-1.5 font-higuen">HARI</h3>
          </div>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[42px] leading-none font-higuen">:</h1>
          </div>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[42px] leading-none font-higuen">
              {timeLeft.hours > 9 ? timeLeft.hours : `0${timeLeft.hours}`}
            </h1>
            <h3 className="text-xs leading-none mt-1.5 font-higuen">JAM</h3>
          </div>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[42px] leading-none font-higuen">:</h1>
          </div>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[42px] leading-none font-higuen">
              {timeLeft.minutes > 9 ? timeLeft.minutes : `0${timeLeft.minutes}`}
            </h1>
            <h3 className="text-xs leading-none mt-1.5 font-higuen">MENIT</h3>
          </div>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[42px] leading-none font-higuen">:</h1>
          </div>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[42px] leading-none font-higuen">
              {timeLeft.seconds > 9 ? timeLeft.seconds : `0${timeLeft.seconds}`}
            </h1>
            <h3 className="text-xs leading-none mt-1.5 font-higuen">DETIK</h3>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CountdownSection
