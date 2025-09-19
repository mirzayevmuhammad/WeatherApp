"use client";

import type React from "react";

interface SearchProps {
  city: string;
  setCity: (city: string) => void;
  onSearch: () => void;
  loading: boolean;
  onAddToFavorites: () => void;
  isInFavorites: boolean;
}

const SearchSection: React.FC<SearchProps> = ({
  city,
  setCity,
  onSearch,
  loading,
  onAddToFavorites,
  isInFavorites,
}) => (
  <div className="flex flex-col sm:flex-row mb-[19px] items-center rounded-[2rem] shadow-lg shadow-sky-700 w-full min-h-[11vh] bg-slate-100 px-[3.5%] py-4 sm:py-0 gap-4 sm:gap-x-[15px] border-2 border-sky-300">
    <input
      type="text"
      className="w-full sm:w-[70%] bg-white border-[#00000013] text-[17px] text-[#000000a8] flex border-2 rounded-[1rem] focus:border-sky-500 p-[17px] focus:outline focus:outline-sky-500 transition-all uppercase"
      placeholder="Enter the city name..."
      value={city}
      onChange={(e) => setCity(e.target.value)}
      onKeyPress={(e) => e.key === "Enter" && onSearch()}
    />
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
      <button
        className="w-full sm:w-auto p-[8px_20px] bg-sky-500 rounded-lg border-2 border-sky-200 text-slate-50 cursor-pointer active:bg-sky-500 text-sm sm:text-base hover:bg-[#74B9FF] hover:mb-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={onSearch}
        disabled={loading}
      >
        {loading ? "🔄 Loading..." : "🔍 Search"}
      </button>
      <button
        className={`w-full sm:w-auto p-[8px_20px] rounded-lg border-2 text-sm sm:text-base cursor-pointer transition-all ${
          isInFavorites
            ? "bg-yellow-500 border-yellow-200 text-white hover:bg-yellow-600"
            : "bg-gray-500 border-gray-200 text-white hover:bg-gray-600"
        }`}
        onClick={onAddToFavorites}
        disabled={isInFavorites}
        title={isInFavorites ? "Already in favorites" : "Add to favorites"}
      >
        {isInFavorites ? "⭐ Favorited" : "☆ Add to Favorites"}
      </button>
    </div>
  </div>
);

export default SearchSection;
