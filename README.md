# 문제 6. 커스텀 훅으로 비즈니스 로직 분리하기

권장 시간: 15분

`HomePage`와 `BookDetailPage`에는 **데이터를 가져오는 코드**와 **화면을 그리는 코드**가 섞여 있어요.
데이터를 가져오는 코드를 커스텀 훅으로 옮겨서, 페이지 컴포넌트는 화면에만 집중하게 만들어 보세요.

## 요구사항

`src/hooks` 폴더를 만들고 진행합니다. 이번에도 화면과 동작은 그대로입니다.

1. **`useBooks.js`**: `HomePage`에서 책 목록을 가져오는 코드를 옮깁니다.
   - 반환값: `books`, `isLoading`
2. **`useBook.js`**: `BookDetailPage`에서 책 한 권을 가져오는 코드를 옮깁니다.
   - 매개변수: `id`
   - 반환값: `book`, `isLoading`

완성하면 페이지에서 이렇게 사용할 수 있어야 합니다.

```jsx
// HomePage.jsx
const { books, isLoading } = useBooks();

// BookDetailPage.jsx
const { id } = useParams();
const { book, isLoading } = useBook(id);
```

> `HomePage`의 `isOpen`은 화면을 여닫는 상태라서 컴포넌트에 그대로 둡니다.

## 미니 복습

커스텀 훅은 **`use`로 시작하고, 안에서 `useState`나 `useEffect` 같은 훅을 사용하는 함수**입니다.
컴포넌트는 JSX를 반환하고, 커스텀 훅은 값이나 함수를 반환해요.

```jsx
// src/hooks/useCounter.js
import { useState } from "react";

function useCounter(initialValue) {
  const [count, setCount] = useState(initialValue);

  const increase = () => setCount(count + 1);

  return { count, increase };
}

export default useCounter;
```

```jsx
// 컴포넌트에서 사용하기
const { count, increase } = useCounter(0);
```

## 막힐 때 보는 힌트

<details>
<summary>힌트 1. 어떤 코드를 옮겨야 할까?</summary>

`HomePage`에서는 `books` state, `isLoading` state, `useEffect` 이렇게 세 덩어리입니다. 잘라내서 `useBooks` 함수 안에 그대로 붙여넣고, 마지막에 필요한 값을 `return` 하세요.

</details>

<details>
<summary>힌트 2. useBook은 id를 어떻게 알까?</summary>

`function useBook(id)`처럼 매개변수로 받습니다. `useParams`는 페이지에 그대로 두세요.

</details>

<details>
<summary>힌트 3. 중괄호로 꺼냈는데 undefined가 나와요</summary>

훅에서 `return { books, isLoading };`처럼 객체로 반환했는지, 이름이 똑같은지 확인하세요.

</details>

## 완료 체크

- [ ] `HomePage`와 `BookDetailPage`에 `useEffect`와 `fetch`가 없다.
- [ ] 목록 페이지와 상세 페이지가 이전과 똑같이 동작한다.
- [ ] `/books/999`로 가면 "책을 찾을 수 없습니다."가 보인다.

## 시간이 남는다면 (선택)

`BookNewPage`의 `title`, `author`는 state와 `onChange`가 똑같은 모양으로 반복됩니다.
`value`와 `onChange`를 반환하는 `useInput` 훅을 만들어 반복을 줄여 보세요.

## 마무리

수고하셨습니다! 내 풀이를 저장해 두고, 시간이 날 때 처음부터 다시 풀어 보세요.

```bash
git add .
git commit -m "problem-6 풀이"
```
