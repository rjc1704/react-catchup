import express from "express";
import cors from "cors";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// 화면에서 "로딩 중" 상태를 눈으로 볼 수 있도록 모든 응답을 0.5초 늦춥니다.
app.use((req, res, next) => {
  setTimeout(next, 500);
});

// 데이터베이스 대신 배열을 사용합니다. 서버를 재시작하면 처음 상태로 돌아갑니다.
const books = [
  {
    id: 1,
    title: "어린 왕자",
    author: "생텍쥐페리",
    description: "사막에 불시착한 조종사가 작은 별에서 온 왕자를 만나는 이야기",
  },
  {
    id: 2,
    title: "데미안",
    author: "헤르만 헤세",
    description: "싱클레어가 데미안을 만나 진짜 자신을 찾아가는 성장 이야기",
  },
  {
    id: 3,
    title: "동물농장",
    author: "조지 오웰",
    description: "인간을 몰아낸 동물들이 직접 농장을 운영하며 벌어지는 이야기",
  },
];

let nextId = 4;

// 책 목록 조회
app.get("/books", (req, res) => {
  res.json(books);
});

// 책 한 권 조회
app.get("/books/:id", (req, res) => {
  const book = books.find((book) => book.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ message: "책을 찾을 수 없습니다." });
  }

  res.json(book);
});

// 책 추가
app.post("/books", (req, res) => {
  const { title, author, description = "" } = req.body ?? {};

  if (!title || !author) {
    return res.status(400).json({ message: "title과 author는 필수입니다." });
  }

  const newBook = { id: nextId, title, author, description };
  nextId += 1;
  books.push(newBook);

  res.status(201).json(newBook);
});

app.listen(PORT, (error) => {
  if (error) {
    console.error(`서버를 켜지 못했습니다: ${error.message}`);
    process.exit(1);
  }
  console.log(`API 서버 실행 중: http://localhost:${PORT}`);
});
