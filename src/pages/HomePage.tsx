"use client"

import { notification } from "antd"
import type React from "react"
import { useEffect, useState } from "react"
import ForecastList from "../components/ForecastList"
import Header from "../components/Header"
import MainWeatherCard from "../components/MainWeatherCard"
import SearchSection from "../components/SearchSection"
import Sidebar from "../components/Sidebar"

type NotificationType = "error"

const API_KEY = "66408c3404af7e9ddb6b287632bb4240"

const HomePage: React.FC = () => {
  const [api] = notification.useNotification()

  const openNotificationWithIcon = (type: NotificationType) => {
    api[type]({
      message: "API Error!",
    })
  }

  const [city, setCity] = useState("Fergana")
  const [weather, setWeather] = useState<any>(null)
  const [forecast, setForecast] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("favoriteCities")
    return saved ? JSON.parse(saved) : ["Fergana", "Andijon"]
  })

  const fetchData = async (cityName?: string) => {
    const targetCity = cityName || city
    try {
      setLoading(true)
      const [w, f] = await Promise.all([
        fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${targetCity}&appid=${API_KEY}&units=metric&lang=uz`,
        ).then((r) => r.json()),
        fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${targetCity}&appid=${API_KEY}&units=metric&lang=uz`,
        ).then((r) => r.json()),
      ])
      setWeather(w)
      setForecast(f.list.slice(0, 40))
      if (cityName) {
        setCity(cityName)
      }
    } catch {
      ;() => openNotificationWithIcon("error")
    } finally {
      setLoading(false)
    }
  }

  const handleFavoriteClick = (favoriteCity: string) => {
    fetchData(favoriteCity)
  }

  const addToFavorites = () => {
    if (!favorites.includes(city)) {
      const newFavorites = [...favorites, city]
      setFavorites(newFavorites)
      localStorage.setItem("favoriteCities", JSON.stringify(newFavorites))
    }
  }

  const removeFromFavorites = (cityToRemove: string) => {
    const newFavorites = favorites.filter((fav) => fav !== cityToRemove)
    setFavorites(newFavorites)
    localStorage.setItem("favoriteCities", JSON.stringify(newFavorites))
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="bg-gradient-to-br from-[#65B2FB] via-[#2590e7f6] to-[#188ae7b7]">
      <div className="max-w-[1200px] w-full mx-auto min-h-screen text-black p-4 sm:p-6 lg:p-8">
        <Header city={weather?.name || city} country={weather?.sys?.country || "UZ"} />
        <SearchSection
          city={city}
          setCity={setCity}
          onSearch={fetchData}
          loading={loading}
          onAddToFavorites={addToFavorites}
          isInFavorites={favorites.includes(city)}
        />
        {weather && <MainWeatherCard weather={weather} />}
        {forecast.length > 0 && <ForecastList forecast={forecast} />}
        <Sidebar
          favorites={favorites}
          onFavoriteClick={handleFavoriteClick}
          onRemoveFavorite={removeFromFavorites}
          currentCity={city}
        />
      </div>
    </div>
  )
}

export default HomePage
