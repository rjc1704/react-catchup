function App() {
  // TODO 1. isOpen을 useState로 바꿔 보세요. (초기값: true)
  const isOpen = true;

  // TODO 2. books를 useState로 바꿔 보세요. (초기값: 빈 배열)
  const books = [{ id: 1, title: "임시 책", author: "임시 저자" }];

  // TODO 3. isLoading을 useState로 바꿔 보세요. (초기값: true)
  const isLoading = false;

  // TODO 2. useEffect로 화면이 처음 나타날 때 책 목록을 가져오세요.

  return (
    <main>
      <h1>나의 책장</h1>

      {/* TODO 1. 버튼을 클릭하면 isOpen이 반대로 바뀌게 해 보세요. */}
      <button>{isOpen ? "목록 숨기기" : "목록 보기"}</button>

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
