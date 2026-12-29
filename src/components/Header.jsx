import { useContext } from "react";
import { Link } from "react-router";
import { FavoriteContext } from "../context/FavoriteContext.jsx";

function Header() {
  const { favoriteIds } = useContext(FavoriteContext);

  return (
    <header className="header">
      <Link to="/">나의 책장</Link>
      <Link to="/books/new">책 추가</Link>
      <span className="favorite-count">찜한 책 {favoriteIds.length}권</span>
    </header>
  );
}

export default Header;
