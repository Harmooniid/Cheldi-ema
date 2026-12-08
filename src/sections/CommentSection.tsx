import {FC} from "react"
import {IComment} from "../Hooks"
import {CommentItem} from "../components"

interface ICommentSectionProps {
  commentName: string
  commentText: string
  commentList: Array<IComment>
  isLoading: boolean
  setCommentText: (value: string) => void
  setCommentName: (value: string) => void
  postComment: () => () => Promise<void>
}
const CommentSection: FC<ICommentSectionProps> = ({
  commentName,
  commentText,
  commentList,
  setCommentText,
  postComment,
  setCommentName,
  isLoading,
}) => {
  return (
    <div className="py-[75px] px-5">
      <div className="flex flex-col items-center justify-center pt-[32px] pb-[48px] px-[18px] gap-8 w-full bg-base-pink rounded-[25px]">
        <h1 className="font-higuen text-base-orange font-bold text-[42px] text-center leading-tight">
          Ucapan <br /> dan Do’a
        </h1>
        <div className="w-full px-2 py-4 bg-base-pink-2 rounded">
          <div className="flex flex-col gap-[11px] w-full max-h-[273px] overflow-hidden overflow-y-scroll ">
            {commentList.map((item, index) => {
              return (
                <CommentItem
                  key={index}
                  message={item.message}
                  name={item.name}
                />
              )
            })}
          </div>
        </div>
        <div>
          <p className="text-center text-[9px] text-base-font">
            Kepada Bapak/Ibu/Saudara/i yang ingin memberikan do’a dan ucapan
            kepada kami, dapat dituliskan dibawah ini :
          </p>
        </div>
        <div className="flex flex-col gap-2 mb-2 w-full">
          <input
            type="text"
            value={commentName}
            onChange={(e) => setCommentName(e.currentTarget.value)}
            className="border border-base-orange bg-base-orange-1 px-4 py-2 rounded-md text-[9px] leading-tight"
            placeholder="Tuliskan Namamu disini"
          />
          <textarea
            value={commentText}
            className="border border-base-orange bg-base-orange-1 px-4 py-2 min-h-[67px] rounded-md text-[9px]"
            onChange={(e) => setCommentText(e.currentTarget.value)}
            placeholder="Ucapan & Do’a untuk mempelai"
          />
          <button
            className="outline-none focus:outline-none uppercase font-bold text-white text-center text-[9px] bg-base-orange px-5 py-2.5 rounded-[5px]"
            disabled={isLoading}
            onClick={postComment()}
          >
            {isLoading ? "Loading .." : "Kirim"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CommentSection
