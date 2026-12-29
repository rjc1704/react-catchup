# 나의 책장 API 서버

React 캐치업 실습(`problem-1` ~ `problem-6`)에서 함께 사용하는 API 서버입니다.

## 실행 방법

실습하는 동안 **이 서버는 계속 켜 두어야 합니다.** 실습 코드와 다른 폴더에 따로 클론하세요.

```bash
git clone -b api-server https://github.com/rjc1704/react-catchup.git api-server
cd api-server
npm install
npm start
```

브라우저에서 http://localhost:4000/books 를 열었을 때 책 목록이 보이면 성공입니다.
서버를 끌 때는 터미널에서 `Ctrl + C`를 누릅니다.

> - 데이터는 메모리에만 저장됩니다. 서버를 다시 켜면 처음 상태(책 3권)로 돌아갑니다.
> - 로딩 화면을 확인할 수 있도록 모든 응답이 0.5초 늦게 옵니다.

## API 문서

기본 주소: `http://localhost:4000`

| 메서드 | 주소 | 설명 |
| --- | --- | --- |
| GET | `/books` | 책 목록 조회 |
| GET | `/books/:id` | 책 한 권 조회 |
| POST | `/books` | 책 추가 |

### 책 데이터 모양

| 이름 | 타입 | 설명 |
| --- | --- | --- |
| `id` | number | 책 번호 (서버가 자동으로 만듦) |
| `title` | string | 제목 |
| `author` | string | 저자 |
| `description` | string | 소개 |

### GET `/books`

책 목록을 배열로 받습니다.

응답 `200`

```json
[
  {
    "id": 1,
    "title": "어린 왕자",
    "author": "생텍쥐페리",
    "description": "사막에 불시착한 조종사가 작은 별에서 온 왕자를 만나는 이야기"
  }
]
```

### GET `/books/:id`

책 한 권을 객체로 받습니다. 예: `/books/1`

응답 `200`

```json
{
  "id": 1,
  "title": "어린 왕자",
  "author": "생텍쥐페리",
  "description": "사막에 불시착한 조종사가 작은 별에서 온 왕자를 만나는 이야기"
}
```

책이 없으면 `404`

```json
{ "message": "책을 찾을 수 없습니다." }
```

### POST `/books`

책을 추가하고, 추가된 책을 받습니다.

요청 body (`title`, `author`는 필수, `description`은 선택)

```json
{
  "title": "모모",
  "author": "미하엘 엔데"
}
```

응답 `201`

```json
{
  "id": 4,
  "title": "모모",
  "author": "미하엘 엔데",
  "description": ""
}
```

필수 값이 없으면 `400`

```json
{ "message": "title과 author는 필수입니다." }
```

요청 예시

```js
const response = await fetch("http://localhost:4000/books", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "모모", author: "미하엘 엔데" }),
});
const newBook = await response.json();
```
