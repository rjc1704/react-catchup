import { useContext, useEffect, useState } from "react";
import BookItem from "../components/BookItem.jsx";
import Loading from "../components/Loading.jsx";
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

      {isLoading && <Loading />}

      {isOpen && (
        <ul className="book-list">
          {books.map((book) => (
            <BookItem
              key={book.id}
              book={book}
              isFavorite={favoriteIds.includes(book.id)}
              onToggle={() => toggleFavorite(book.id)}
            />
          ))}
        </ul>
      )}
    </main>
  );
}

export default HomePage;
