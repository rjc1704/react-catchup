import { Routes, Route } from "react-router";
import Header from "./components/Header.jsx";
import BookDetailPage from "./pages/BookDetailPage.jsx";
import BookNewPage from "./pages/BookNewPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetailPage />} />
        <Route path="/books/new" element={<BookNewPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
