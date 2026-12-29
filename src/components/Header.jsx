function Header() {
  // TODO 4. useContext로 favoriteIds를 꺼내 찜한 책의 개수를 보여주세요.
  const favoriteCount = 0;

  return (
    <header className="header">
      <strong>나의 책장</strong>
      <span className="favorite-count">찜한 책 {favoriteCount}권</span>
    </header>
  );
}

export default Header;
