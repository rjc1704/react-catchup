import { useEffect, useState } from "react";

function HomePage() {
  const [isOpen, setIsOpen] = useState(true);
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // TODO 5. useContext로 favoriteIds와 toggleFavorite을 꺼내세요.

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
                <h3>{book.title}</h3>
                <p>{book.author}</p>
              </div>
              {/* TODO 5. 클릭하면 찜이 바뀌고, 찜한 책은 "❤️ 찜"으로 보이게 하세요. */}
              <button>🤍 찜</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default HomePage;
