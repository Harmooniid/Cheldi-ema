import  { FC } from 'react'

interface IAlertCopy{
    show:boolean
}
const AlertCopy:FC<IAlertCopy> = ({show}) => {
  return (
    <div className={`w-full fixed p-4 bottom-20 z-[70] ${show?"visible":"invisible"} animate-bounce`}>
        <div className='w-full h-full p-2 text-[12px] bg-opacity-80 bg-base-harmooni text-white rounded-lg text-center'>Text Copied !</div>
    </div>
  )
}

export default AlertCopy