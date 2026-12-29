import { useEffect, useState } from "react";

function BookDetailPage() {
  // TODO 4. useParams로 주소에 있는 id를 꺼내세요.
  const id = 1;

  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      const response = await fetch(`http://localhost:4000/books/${id}`);

      if (response.ok) {
        const data = await response.json();
        setBook(data);
      }

      setIsLoading(false);
    };

    fetchBook();
  }, [id]);

  if (isLoading) {
    return (
      <main>
        <p>불러오는 중...</p>
      </main>
    );
  }

  if (!book) {
    return (
      <main>
        <p>책을 찾을 수 없습니다.</p>
      </main>
    );
  }

  return (
    <main>
      <h1>{book.title}</h1>
      <p>저자: {book.author}</p>
      <p>{book.description || "소개가 없습니다."}</p>
    </main>
  );
}

export default BookDetailPage;
