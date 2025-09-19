import type React from "react";

interface ForecastListProps {
  forecast: any[];
}

const ForecastList: React.FC<ForecastListProps> = ({ forecast }) => {
  const getIcon = (main: string) =>
    main === "Clear"
      ? "☀️"
      : main === "Clouds"
      ? "☁️"
      : main === "Rain"
      ? "🌧️"
      : main === "Snow"
      ? "❄️"
      : "🌤️";

  return (
    <div style={{ marginTop: "20px" }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-[15px]">
        {forecast
          .filter((_, idx) => idx % 8 === 0)
          .map((item, idx) => (
            <div
              key={idx}
              className="bg-white/95 backdrop-blur-[10px] rounded-[20px] p-4 sm:p-6 lg:p-[40px] shadow-[0_8px_32px_rgba(0,0,0,0.1)] text-center"
            >
              <div className="text-xs sm:text-sm lg:text-base mb-2">
                {new Date(item.dt_txt).toLocaleDateString("uz-UZ", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })}
              </div>
              <div className="text-2xl sm:text-3xl lg:text-[40px] m-[10px_0px] sm:m-[15px_0px] lg:m-[20px_0px]">
                {getIcon(item.weather[0].main)}
              </div>
              <div className="text-base sm:text-lg lg:text-[18px] font-bold mb-1">
                {Math.round(item.main.temp)}°C
              </div>
              <div className="text-xs sm:text-sm lg:text-[14px] text-gray-600">
                {item.weather[0].description}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ForecastList;
