import { useState } from "react";
import { useNavigate } from "react-router";
import TextField from "../components/TextField.jsx";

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
        <TextField
          label="제목"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <TextField
          label="저자"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
        />
        <button type="submit">책 추가하기</button>
      </form>
    </main>
  );
}

export default BookNewPage;
