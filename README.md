# 문제 1. useState, useEffect로 책 목록 완성하기

권장 시간: 20분

화면(UI)은 이미 완성되어 있습니다. 지금은 가짜 데이터가 보이고 버튼도 동작하지 않아요.
`useState`와 `useEffect`로 화면을 살아 움직이게 만들어 보세요.

## 처음 한 번만: 실습 준비

준비물: Node.js 20.19 이상 (22 버전이라면 22.12 이상). `node -v`로 확인하세요.

터미널을 **2개** 열고, API 서버와 실습 코드를 **서로 다른 폴더**에 클론합니다.

터미널 1 - API 서버 (실습이 끝날 때까지 끄지 마세요)

```bash
git clone -b api-server https://github.com/rjc1704/react-catchup.git api-server
cd api-server
npm install
npm start
```

터미널 2 - 실습 코드

```bash
git clone -b problem-1 https://github.com/rjc1704/react-catchup.git react-catchup
cd react-catchup
npm install
npm run dev
```

http://localhost:5173 에서 실습 화면을, http://localhost:4000/books 에서 책 데이터를 볼 수 있으면 준비 끝!

## 요구사항

수정할 파일: `src/App.jsx`

1. **목록 숨기기/보기**: 버튼을 클릭할 때마다 책 목록이 사라졌다가 다시 나타납니다.
2. **책 목록 가져오기**: 화면이 처음 나타날 때 `GET http://localhost:4000/books`로 책 목록을 가져와 보여줍니다.
3. **로딩 표시**: 책을 가져오는 동안 "불러오는 중..."이 보이고, 다 가져오면 사라집니다.

## 미니 복습

**useState**: 바뀌면 화면도 다시 그려져야 하는 값을 저장합니다.

```jsx
const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>{count}</button>;
```

**useEffect**: 두 번째 값으로 빈 배열 `[]`을 넣으면 화면이 처음 나타날 때 실행됩니다.

```jsx
useEffect(() => {
  console.log("화면이 처음 나타났어요!");
}, []);
```

## 막힐 때 보는 힌트

<details>
<summary>힌트 1. true/false를 반대로 바꾸기</summary>

`!`를 붙이면 반대 값이 됩니다. `!true`는 `false`예요.

</details>

<details>
<summary>힌트 2. useEffect 안에서 데이터 가져오기</summary>

`useEffect`에 넣는 함수에는 `async`를 바로 붙일 수 없어요. 안에서 함수를 만들고 호출하세요.

```jsx
useEffect(() => {
  const fetchUsers = async () => {
    const response = await fetch("서버 주소");
    const data = await response.json();
    // 여기서 data를 state에 저장
  };

  fetchUsers();
}, []);
```

</details>

<details>
<summary>힌트 3. 로딩은 언제 끝날까?</summary>

`isLoading`은 `true`로 시작하고, 데이터를 state에 저장한 다음 `false`로 바꾸면 됩니다.

</details>

<details>
<summary>요청이 두 번 가요!</summary>

정상입니다. 개발 중에는 `StrictMode`가 실수를 찾아 주려고 effect를 한 번 더 실행해요.

</details>

## 완료 체크

- [ ] 새로고침하면 "불러오는 중..."이 잠깐 보였다가 사라진다.
- [ ] 어린 왕자, 데미안, 동물농장이 보인다.
- [ ] 버튼을 누르면 목록이 숨겨지고, 다시 누르면 보인다.

## 다음 문제로 이동하기

내 풀이를 저장(커밋)한 다음 이동합니다. 터미널에서 `Ctrl + C`로 개발 서버를 끄고 입력하세요.

```bash
git add .
git commit -m "problem-1 풀이"
git switch -c problem-2
git reset --hard origin/problem-2
npm run dev
```

> `git reset --hard`는 지금 코드를 다음 문제의 시작 코드로 덮어씌웁니다. 커밋하지 않은 풀이는 사라지니 **커밋을 꼭 먼저** 하세요!

> 다음 문제의 시작 코드에는 이번 문제의 완성 코드가 들어 있어요. 다 못 풀었어도 괜찮습니다!
