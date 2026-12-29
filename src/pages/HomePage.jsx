import { useContext, useEffect, useState } from "react";
import { FavoriteContext } from "../context/FavoriteContext.jsx";

function HomePage() {
  const [isOpen, setIsOpen] = useState(true);
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const { favoriteIds, toggleFavorite } = useContext(FavoriteContext);

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch("http://localhost:4000/books");
      const data = await response.json();
      setBooks(data);
      setIsLoading(false);
    };

    fetchBooks();
  }, []);

  return (
    <main>
      <h1>책 목록</h1>

      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "목록 숨기기" : "목록 보기"}
      </button>

      {isLoading && <p>불러오는 중...</p>}

      {isOpen && (
        <ul className="book-list">
          {books.map((book) => (
            <li key={book.id} className="book-item">
              <div>
                {/* TODO 3. 제목을 클릭하면 상세 페이지로 이동하는 Link를 만드세요. */}
                <h3>{book.title}</h3>
                <p>{book.author}</p>
              </div>
              <button onClick={() => toggleFavorite(book.id)}>
                {favoriteIds.includes(book.id) ? "❤️ 찜" : "🤍 찜"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default HomePage;
