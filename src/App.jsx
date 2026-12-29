import { useEffect, useState } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // TODO 1. title과 author를 저장할 state를 만드세요. (초기값: 빈 문자열)

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch("http://localhost:4000/books");
      const data = await response.json();
      setBooks(data);
      setIsLoading(false);
    };

    fetchBooks();
  }, []);

  const handleSubmit = async (event) => {
    // TODO 2. 폼을 제출해도 새로고침되지 않게 막으세요.
    // TODO 3. 제목이나 저자가 비어 있으면 alert를 띄우고 함수를 끝내세요.
    // TODO 4. POST 요청으로 새 책을 추가하세요.
    // TODO 5. 응답으로 받은 책을 목록에 추가하고, 입력창을 비우세요.
  };

  return (
    <main>
      <h1>나의 책장</h1>

      <form className="book-form" onSubmit={handleSubmit}>
        {/* TODO 1. 두 input에 value와 onChange를 연결하세요. */}
        <label>
          제목
          <input type="text" />
        </label>
        <label>
          저자
          <input type="text" />
        </label>
        <button type="submit">책 추가하기</button>
      </form>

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
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
