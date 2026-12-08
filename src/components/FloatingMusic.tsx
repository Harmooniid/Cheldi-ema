import {FC, RefObject} from "react"
import {backSound, volumeMute, volumeUp} from "../assets"

interface IFloatingfMusic {
  audioRef: RefObject<HTMLAudioElement>
  buttonPLay: RefObject<HTMLButtonElement>
  onPlay: () => void
  isPlayed:boolean
}

const FloatingMusic: FC<IFloatingfMusic> = ({audioRef,onPlay,buttonPLay, isPlayed}) => {
  return (
    <div>
      <audio className="hidden" ref={audioRef}>
        <source src={backSound} type="audio/mp3" />
        Your browser does not support the audio tag.
      </audio>
      <button
      ref={buttonPLay}
      onClick={onPlay}
        className={`h-10 w-10 p-2.5 bg-white flex justify-center items-center shadow-md rounded-full fixed z-50 bottom-10 ml-6`}
      >
        <img src={isPlayed? volumeUp : volumeMute} alt="" />
      </button>
    </div>
  )
}

export default FloatingMusic
