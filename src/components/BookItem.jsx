import { Link } from "react-router";

function BookItem({ book, isFavorite, onToggle }) {
  return (
    <li className="book-item">
      <div>
        <h3>
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </h3>
        <p>{book.author}</p>
      </div>
      <button onClick={onToggle}>{isFavorite ? "❤️ 찜" : "🤍 찜"}</button>
    </li>
  );
}

export default BookItem;
