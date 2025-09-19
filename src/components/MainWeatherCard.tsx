import type React from "react"

interface WeatherProps {
  weather: any
}

const MainWeatherCard: React.FC<WeatherProps> = ({ weather }) => {
  const getWeatherIcon = (main: string) =>
    main === "Clear" ? "☀️" : main === "Clouds" ? "☁️" : main === "Rain" ? "🌧️" : main === "Snow" ? "❄️" : "🌤️"

  return (
    <div className="bg-slate-100 shadow-lg shadow-sky-700 rounded-[2rem] border-2 border-sky-300 p-4 sm:p-6 lg:p-[40px] text-center">
      <div className="text-xl sm:text-2xl lg:text-[31px] font-black mb-2.5 text-[#2d3436]">
        {weather.name.toUpperCase()}
      </div>
      <div className="text-4xl sm:text-6xl lg:text-[91px] m-[20px_0px]">{getWeatherIcon(weather.weather[0].main)}</div>
      <div className="mb-[20px] text-[#2d3436] text-base sm:text-lg lg:text-[21px] font-black">
        {weather.weather[0].description}
      </div>
      <div className="text-3xl sm:text-4xl lg:text-[60px] font-black text-[#168ae2e1] m-[20px_0px]">
        {Math.round(weather.main.temp)}°C
      </div>
      <div className="text-sm sm:text-base lg:text-[17px] text-[#636e72] mb-[30px]">
        To Feel: {Math.round(weather.main.feels_like)}°C
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-[20px] mb-[30px]">
        <div className="flex items-center justify-center gap-[10px] p-3 sm:p-[15px] bg-[#83c7ff54] border-2 border-[#83c7ff57] rounded-[17px] text-sm sm:text-base">
          💧 Wet: {weather.main.humidity}%
        </div>
        <div className="flex items-center justify-center gap-[10px] p-3 sm:p-[15px] bg-[#83c7ff54] border-2 border-[#83c7ff57] rounded-[17px] text-sm sm:text-base">
          🌬️ Wind: {weather.wind.speed} m/s
        </div>
        <div className="flex items-center justify-center gap-[10px] p-3 sm:p-[15px] bg-[#83c7ff54] border-2 border-[#83c7ff57] rounded-[17px] text-sm sm:text-base">
          📊 Pressure: {weather.main.pressure} hPa
        </div>
        <div className="flex items-center justify-center gap-[10px] p-3 sm:p-[15px] bg-[#83c7ff54] border-2 border-[#83c7ff57] rounded-[17px] text-sm sm:text-base">
          👁️ See: {weather.visibility / 1000} km
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-around mt-[20px] gap-4 sm:gap-0">
        <div className="flex items-center justify-center gap-[20px] text-sm sm:text-base">
          🌅 {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}
        </div>
        <div className="flex items-center justify-center gap-[20px] text-sm sm:text-base">
          🌇 {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}
        </div>
      </div>
    </div>
  )
}

export default MainWeatherCard
