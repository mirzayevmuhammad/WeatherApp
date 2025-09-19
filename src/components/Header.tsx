"use client"

import type React from "react"
import { useEffect, useState } from "react"

interface HeaderProps {
  city: string
  country: string
}

const Header: React.FC<HeaderProps> = ({ city, country }) => {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const formattedTime = now.toLocaleTimeString()
      setTime(formattedTime)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])
  const [date, setDate] = useState<string>("")

  useEffect(() => {
    const now = new Date()
    const year = now.getFullYear()
    const day = now.getDate()

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    const months = ["Jan", "Feb", "March", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"]

    const weekday = weekdays[now.getDay()]
    const month = months[now.getMonth()]
    setDate(`${year}-y , ${day}-${month} ${weekday}`)
  }, [])
  return (
    <div className="mb-5 w-full px-3 sm:px-5 py-4 sm:py-0 flex flex-col sm:flex-row justify-between items-center rounded-[2rem] shadow-lg shadow-sky-700 min-h-[11vh] bg-slate-100 border-2 border-sky-300 gap-4 sm:gap-0">
      <div className="flex items-center w-full sm:w-[35%] justify-center sm:justify-start gap-x-2 sm:gap-x-3">
        <img
          src="images.png"
          className="w-8 sm:w-10 lg:w-12 rounded-full border-b-2 shadow-sm shadow-black border-black"
        />
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold">Weather App</h2>
      </div>
      <div className="flex w-full sm:w-auto flex-col items-center sm:items-end gap-y-1 text-center sm:text-right">
        <h3 className="font-bold text-base sm:text-lg lg:text-xl">{time}</h3>
        <span className="opacity-45 text-xs sm:text-sm lg:text-base">{date}</span>
        <span className="text-xs sm:text-sm lg:text-base text-sky-500">
          📍 {city} {country}
        </span>
      </div>
    </div>
  )
}

export default Header
