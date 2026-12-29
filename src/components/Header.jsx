import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext.jsx";

function Header() {
  const { favoriteIds } = useContext(FavoriteContext);

  return (
    <header className="header">
      {/* TODO 3. "나의 책장"은 "/", "책 추가"는 "/books/new"로 이동하는 Link로 바꾸세요. */}
      <strong>나의 책장</strong>
      <span>책 추가</span>
      <span className="favorite-count">찜한 책 {favoriteIds.length}권</span>
    </header>
  );
}

export default Header;
