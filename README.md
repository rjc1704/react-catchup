# 문제 3. Context API로 전역 상태 만들기

권장 시간: 20분

책을 "찜"하는 기능을 만듭니다. 찜 버튼은 `HomePage`에, 찜한 개수는 `Header`에 있어요.
서로 다른 두 컴포넌트가 **같은 상태**를 사용할 수 있도록 Context를 만들어 보세요.

```
main.jsx
└─ FavoriteProvider   ← 찜 상태를 가지고 있는 곳
   └─ App
      ├─ Header       ← 찜한 개수를 보여주는 곳
      └─ HomePage     ← 찜 버튼을 누르는 곳
```

> 2번에서 만든 책 추가 폼은 잠시 빼 두었어요. 4번 문제에서 별도의 페이지로 다시 만납니다.

## 요구사항

순서대로 진행하면 됩니다.

1. `src/context/FavoriteContext.jsx`: `FavoriteContext`를 만듭니다.
2. `src/context/FavoriteContext.jsx`: `FavoriteProvider`를 만들고 `favoriteIds`와 `toggleFavorite`을 전달합니다.
3. `src/main.jsx`: `App`을 `FavoriteProvider`로 감쌉니다.
4. `src/components/Header.jsx`: 찜한 책이 몇 권인지 보여줍니다.
5. `src/pages/HomePage.jsx`: 버튼을 누르면 찜이 추가되거나 취소됩니다. 찜한 책은 `❤️ 찜`, 아닌 책은 `🤍 찜`으로 보입니다.

## 미니 복습

Context는 **만들기 → 감싸기 → 꺼내 쓰기** 3단계만 기억하세요.

```jsx
// 1. 만들기
import { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

```jsx
// 2. 감싸기
<ThemeProvider>
  <App />
</ThemeProvider>
```

```jsx
// 3. 꺼내 쓰기
const { theme } = useContext(ThemeContext);
```

## 막힐 때 보는 힌트

<details>
<summary>힌트 1. 배열에 값이 있는지 확인하기</summary>

```jsx
[1, 2, 3].includes(2); // true
```

</details>

<details>
<summary>힌트 2. 배열 state에서 추가하고 빼기</summary>

```jsx
setNumbers([...numbers, 4]); // 4 추가하기
setNumbers(numbers.filter((number) => number !== 4)); // 4 빼기
```

</details>

<details>
<summary>힌트 3. 버튼을 누를 때 값을 함께 전달하기</summary>

```jsx
<button onClick={() => remove(user.id)}>삭제</button>
```

</details>

## 완료 체크

- [ ] 찜 버튼을 누르면 `🤍`가 `❤️`로 바뀌고, 헤더의 숫자가 1 늘어난다.
- [ ] 다시 누르면 `🤍`로 돌아오고, 헤더의 숫자가 1 줄어든다.

> 새로고침하면 찜이 사라지는 것은 정상입니다. state는 새로고침하면 처음 값으로 돌아가요.

## 다음 문제로 이동하기

```bash
git add .
git commit -m "problem-3 풀이"
git switch -c problem-4
git reset --hard origin/problem-4
npm run dev
```

> `git reset --hard`는 지금 코드를 다음 문제의 시작 코드로 덮어씌웁니다. 커밋하지 않은 풀이는 사라지니 **커밋을 꼭 먼저** 하세요!
