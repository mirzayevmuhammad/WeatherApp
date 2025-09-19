import type React from "react"
import Favorites from "./Favorites"

interface SidebarProps {
  favorites: string[]
  onFavoriteClick: (city: string) => void
  onRemoveFavorite: (city: string) => void
  currentCity: string
}

const Sidebar: React.FC<SidebarProps> = ({ favorites, onFavoriteClick, onRemoveFavorite, currentCity }) => {
  return (
    <div className="sidebar">
      <Favorites
        favorites={favorites}
        onFavoriteClick={onFavoriteClick}
        onRemoveFavorite={onRemoveFavorite}
        currentCity={currentCity}
      />
    </div>
  )
}

export default Sidebar
