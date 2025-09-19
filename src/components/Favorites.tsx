"use client"

import type React from "react"
import { useState, useEffect } from "react"

interface FavoritesProps {
  favorites: string[]
  onFavoriteClick: (city: string) => void
  onRemoveFavorite: (city: string) => void
  currentCity: string
}

const API_KEY = "66408c3404af7e9ddb6b287632bb4240"

const Favorites: React.FC<FavoritesProps> = ({ favorites, onFavoriteClick, onRemoveFavorite, currentCity }) => {
  const [favoriteWeather, setFavoriteWeather] = useState<{ [key: string]: number }>({})

  const fetchFavoriteWeather = async () => {
    const weatherData: { [key: string]: number } = {}

    for (const city of favorites) {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
        )
        const data = await response.json()
        if (data.main) {
          weatherData[city] = Math.round(data.main.temp)
        }
      } catch (error) {
        console.log(`Error fetching weather for ${city}:`, error)
        weatherData[city] = 0
      }
    }

    setFavoriteWeather(weatherData)
  }

  useEffect(() => {
    if (favorites.length > 0) {
      fetchFavoriteWeather()
    }
  }, [favorites])

  return (
    <div className="mt-6 sm:mt-8 lg:mt-[40px] bg-white/95 backdrop-blur-[10px] rounded-[15px] p-4 sm:p-6 lg:p-[25px] shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
      <div className="text-base sm:text-lg lg:text-[18px] font-bold text-[#2d3436] mb-4 sm:mb-6 lg:mb-[20px] flex items-center gap-[10px]">
        ⭐ Favourite Cities
      </div>
      <div className="flex flex-col gap-2 sm:gap-3 lg:gap-[10px]">
        {favorites.map((city) => (
          <div
            key={city}
            className={`flex justify-between items-center px-3 sm:px-4 lg:px-[15px] py-2 sm:py-3 lg:py-[12px] rounded-[8px] cursor-pointer transition-all duration-300 ease-in-out group relative ${
              currentCity === city
                ? "bg-[rgba(116,185,255,0.3)] border-2 border-[#0984e3]"
                : "bg-[rgba(116,185,255,0.1)] hover:bg-[rgba(116,185,255,0.2)]"
            }`}
            onClick={() => onFavoriteClick(city)}
          >
            <div className="text-[#2d3436] font-black text-sm sm:text-base">{city}</div>
            <div className="flex items-center gap-2">
              <span className="text-[#0984e3] font-black text-sm sm:text-base">
                {favoriteWeather[city] ? `${favoriteWeather[city]}°C` : "--°C"}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onRemoveFavorite(city)
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-red-500 hover:text-red-700 ml-2 text-lg font-bold"
                title="Remove from favorites"
              >
                ×
              </button>
            </div>
          </div>
        ))}
        {favorites.length === 0 && <div className="text-center text-gray-500 py-4">No favorite cities yet</div>}
      </div>
    </div>
  )
}

export default Favorites
