import {FC} from "react"

interface ICommentItemProps {
  message: string
  name: string
}
const CommentItem: FC<ICommentItemProps> = ({message, name}) => {
  return (
    <div className={`bg-white p-2 rounded-lg w-full flex flex-col`}>
      <span className="text-[9px] text-black font-semibold">{name}</span>
      <span className="text-[8px]">{message}</span>
    </div>
  )
}

export default CommentItem
