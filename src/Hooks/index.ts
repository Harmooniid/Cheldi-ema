import {useParams} from "react-router-dom"
import {supabase} from "../lib/supabse"
import {
  SyntheticEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"

export interface IComment {
  id: string
  message: string
  name: string
  createdAt: string
}

export interface ITimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const useCustom = () => {
  const {slug, bride} = useParams()
  const initialTimeLeft: ITimeLeft = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  }

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isLoadingPost, setIsLoadingPost] = useState<boolean>(false)
  const [commentText, setCommentText] = useState<string>("")
  const [commentName, setCommentName] = useState<string>("")
  const [commentList, setCommentList] = useState<Array<IComment>>([])
  const [isScrolled, setIsScrolled] = useState<boolean>(false)
  const [isPlayed, setIsPlayed] = useState<boolean>(true)
  const [show, setShow] = useState<boolean>(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const buttonPlay = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const brideName = "cheldi-ema"

  const isValid = useMemo(() => {
    return bride === brideName
  }, [bride])

  const onPLay = () => {
    setIsPlayed(!audioRef.current?.paused)
    if (!audioRef.current?.paused) {
      audioRef.current?.pause()
    } else {
      audioRef.current?.play()
    }
  }

  const calculateTimeLeft = () => {
    const expiredDate = new Date("2026-12-30T08:00:00+07:00")
    const diff = +expiredDate - +new Date()
    let timeLeft: ITimeLeft = initialTimeLeft
    if (diff > 0) {
      timeLeft = {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      }
    }

    return timeLeft
  }

  const guestName: string = useMemo(() => {
    return (
      slug
        ?.split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ") || ""
    )
  }, [slug])

  const [timeLeft, setTimeLeft] = useState<ITimeLeft>(calculateTimeLeft())

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearTimeout(timer)
  })

  const postComment = useCallback(
    () => async () => {
      setIsLoadingPost(true)
      if (!!commentText) {
        await supabase.from("comment").insert({
          message: commentText,
          name: commentName,
        })
        setCommentText("")
        setCommentName("")
      } else {
        alert("comment cannot be empty")
      }
      setIsLoadingPost(false)
    },
    [commentName, commentText],
  )

  const getAllComment = useCallback(async () => {
    const comments = await supabase
      .from("comment")
      .select("id,message,createdAt,name")
      .order("createdAt", {ascending: false})
    if (!!comments && !!comments.data) {
      const mappedResponse: Array<IComment> = comments.data.map((item: any) => {
        return {
          id: item.id,
          message: item.message,
          name: item.name,
          createdAt: item.createdAt,
        }
      })
      setCommentList(mappedResponse)
    }
  }, [])

  const openInvitation = () => {
    containerRef.current?.scrollTo({
      top: window.innerHeight + 20,
      behavior: "smooth", // You can use 'auto' instead of 'smooth' for instant scrolling
    })
    if (!isScrolled) {
      audioRef.current?.play()
      setIsPlayed(false)
    }
  }

  const onScroll = (e: SyntheticEvent<HTMLDivElement>) => {
    if (e.currentTarget.scrollTop >= window.innerHeight && !isScrolled) {
      const timeout = setTimeout(() => {
        setIsScrolled(true)
      }, 500)

      return () => clearTimeout(timeout)
    }
  }

  const copyText = (customText?: string) => {
    const copyDiv = document.getElementById("copyDiv")
    const textToCopy =
      typeof customText === "string"
        ? customText
        : copyDiv?.innerText || copyDiv?.textContent || ""
    const tempInput = document.createElement("input")
    tempInput.value = textToCopy
    document.body.appendChild(tempInput)

    tempInput.select()
    document.execCommand("copy")

    document.body.removeChild(tempInput)
    setShow(true)
    const timeOut = setTimeout(() => {
      setShow(false)
    }, 1000)

    return () => clearTimeout(timeOut)
  }

  useEffect(() => {
    const channel = supabase
      .channel("insert")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "comment",
        },
        () => {
          getAllComment()
        },
      )
      .subscribe()

    return () => {
      channel.unsubscribe()
    }
  }, [])

  return {
    data: {
      isLoading,
      slug,
      guestName,
      commentText,
      commentList,
      isLoadingPost,
      timeLeft,
      commentName,
      audioRef,
      isScrolled,
      buttonPlay,
      containerRef,
      isPlayed,
      show,
      isValid,
    },
    method: {
      setIsLoading,
      setCommentText,
      setCommentName,
      postComment,
      getAllComment,
      openInvitation,
      onPLay,
      setIsScrolled,
      onScroll,
      copyText,
    },
  }
}

export default useCustom
