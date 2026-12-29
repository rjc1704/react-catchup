# 문제 4. React Router로 페이지 나누기

권장 시간: 20분

페이지 컴포넌트는 `src/pages`에 모두 준비되어 있습니다. 하지만 지금은 어떤 주소로 가도 목록만 보여요.
주소마다 알맞은 페이지를 연결하고, **리스트 페이지 → 상세 페이지**로 이동하는 패턴을 익혀 보세요.

> `react-router`는 이미 설치되어 있습니다.

## 페이지 구성

| 주소 | 컴포넌트 | 설명 |
| --- | --- | --- |
| `/` | `HomePage` | 책 목록 |
| `/books/:id` | `BookDetailPage` | 책 상세 |
| `/books/new` | `BookNewPage` | 책 추가 |
| 그 외 모든 주소 | `NotFoundPage` | 404 화면 |

## 요구사항

순서대로 진행하면 됩니다.

1. `src/main.jsx`: 앱 전체를 `BrowserRouter`로 감쌉니다.
2. `src/App.jsx`: 위 표를 보고 `Routes`와 `Route`를 설정합니다. `Header`는 모든 페이지에 보입니다.
3. `src/components/Header.jsx`, `src/pages/HomePage.jsx`: `Link`로 페이지를 이동합니다.
   - 헤더의 "나의 책장" → `/`
   - 헤더의 "책 추가" → `/books/new`
   - 목록의 책 제목 → 그 책의 상세 페이지 (예: `/books/2`)
4. `src/pages/BookDetailPage.jsx`: `useParams`로 주소의 `id`를 꺼내 알맞은 책을 보여줍니다.
5. `src/pages/BookNewPage.jsx`: 책을 추가하면 `useNavigate`로 목록 페이지(`/`)로 이동합니다.

## 미니 복습

모두 `react-router`에서 가져옵니다.

```jsx
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from "react-router";
```

**라우트 설정**: `:id`는 바뀌는 값, `*`는 나머지 모든 주소를 뜻합니다.

```jsx
<Routes>
  <Route path="/users" element={<UserListPage />} />
  <Route path="/users/:id" element={<UserDetailPage />} />
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

**이동하기**: 클릭해서 이동할 때는 `Link`, 코드로 이동할 때는 `useNavigate`를 사용합니다.

```jsx
<Link to="/users">유저 목록</Link>;

const navigate = useNavigate();
navigate("/users");
```

**주소의 값 꺼내기**: 주소가 `/users/3`이고 path가 `/users/:id`라면 `id`는 `"3"`입니다.

```jsx
const { id } = useParams();
```

## 막힐 때 보는 힌트

<details>
<summary>힌트 1. BrowserRouter는 어디에?</summary>

`StrictMode` 바로 안쪽에서 `FavoriteProvider`를 감싸면 됩니다.

</details>

<details>
<summary>힌트 2. 책마다 다른 주소로 연결하기</summary>

백틱(`` ` ``)과 `${}`를 사용합니다.

```jsx
<Link to={`/users/${user.id}`}>{user.name}</Link>
```

</details>

<details>
<summary>힌트 3. 화면이 하얗게 나와요</summary>

브라우저 개발자 도구의 Console을 확인하세요. `Link`나 `Routes`가 `BrowserRouter` 바깥에 있거나 import를 빠뜨렸을 때 자주 생깁니다.

</details>

## 완료 체크

- [ ] 책 제목을 클릭하면 새로고침 없이 그 책의 상세 페이지로 이동한다.
- [ ] 책을 추가하면 목록 페이지로 이동하고, 추가한 책이 보인다.
- [ ] 찜을 한 뒤 다른 페이지로 이동해도 헤더의 숫자가 그대로다.
- [ ] `/hello`처럼 없는 주소로 가면 404 화면이 보인다.

## 다음 문제로 이동하기

```bash
git add .
git commit -m "problem-4 풀이"
git switch -c problem-5
git reset --hard origin/problem-5
npm run dev
```

> `git reset --hard`는 지금 코드를 다음 문제의 시작 코드로 덮어씌웁니다. 커밋하지 않은 풀이는 사라지니 **커밋을 꼭 먼저** 하세요!
