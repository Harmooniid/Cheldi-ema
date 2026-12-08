import { FC } from "react"
import {bgIllustration3} from "../assets"

interface IQuotesSection{
  content: string
  arabic?: string
  source?: string
}

const QuotesSection:FC<IQuotesSection> = ({content, arabic, source}) => {
  if (arabic) {
    return (
      <div
        className="flex flex-col items-center justify-center w-full bg-base-pink bg-cover bg-center bg-no-repeat px-8 py-12 text-center gap-3"
        style={{backgroundImage: `url(${bgIllustration3})`}}
      >
        <p
          dir="rtl"
          className="font-arabic max-w-[310px] text-[15px] leading-[2.1] text-base-font"
        >
          {arabic}
        </p>
        <p className="max-w-[300px] text-[9px] leading-relaxed text-base-font">
          {content}
        </p>
        {source && (
          <span className="text-[9px] font-bold text-base-orange">
            ({source})
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center relative w-full h-fit">
      <img src={bgIllustration3} className="" alt="" />
      <p className="max-w-[261px] absolute text-center text-[9px]">
        {content}
      </p>
    </div>
  )
}

export default QuotesSection
