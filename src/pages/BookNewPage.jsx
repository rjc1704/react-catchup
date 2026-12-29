import { useState } from "react";
import { useNavigate } from "react-router";

function BookNewPage() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim() || !author.trim()) {
      alert("제목과 저자를 모두 입력해 주세요.");
      return;
    }

    await fetch("http://localhost:4000/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, author }),
    });

    navigate("/");
  };

  return (
    <main>
      <h1>책 추가</h1>

      <form className="book-form" onSubmit={handleSubmit}>
        <label>
          제목
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <label>
          저자
          <input
            type="text"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
          />
        </label>
        <button type="submit">책 추가하기</button>
      </form>
    </main>
  );
}

export default BookNewPage;
