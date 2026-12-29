# 문제 2. 제어 컴포넌트로 폼 제출하기

권장 시간: 20분

책을 추가하는 폼이 생겼습니다. 아직은 제출하면 페이지가 새로고침되기만 해요.
입력값을 state로 관리하는 **제어 컴포넌트**로 만들고, 새 책을 추가해 보세요.

> 시작 전에 확인: API 서버(다른 터미널)가 켜져 있나요? API 사용법은 `api-server` 브랜치의 README에 있습니다.

## 요구사항

수정할 파일: `src/App.jsx`

1. **입력값 관리**: 제목과 저자 입력값을 state로 관리합니다.
2. **새로고침 막기**: 폼을 제출해도 페이지가 새로고침되지 않습니다.
3. **빈 값 확인**: 제목이나 저자가 비어 있으면 `alert`를 띄우고, 요청을 보내지 않습니다.
4. **책 추가**: `POST http://localhost:4000/books`로 새 책을 추가합니다.
5. **화면 반영**: 추가한 책이 목록에 바로 보이고, 입력창은 비워집니다.

## 미니 복습

**제어 컴포넌트**: `input`의 값을 state가 관리합니다. `value`와 `onChange`가 항상 짝꿍이에요.

```jsx
const [name, setName] = useState("");

<input value={name} onChange={(event) => setName(event.target.value)} />;
```

**배열 state에 추가하기**: `push` 대신 새 배열을 만들어 줍니다.

```jsx
setFruits([...fruits, "사과"]);
```

## 막힐 때 보는 힌트

<details>
<summary>힌트 1. 새로고침 막기</summary>

```jsx
event.preventDefault();
```

</details>

<details>
<summary>힌트 2. 빈 값이면 함수 끝내기</summary>

```jsx
if (!name) {
  alert("이름을 입력해 주세요.");
  return;
}
```

</details>

<details>
<summary>힌트 3. POST 요청 보내기</summary>

```jsx
const response = await fetch("서버 주소", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, age }),
});
const newUser = await response.json();
```

</details>

<details>
<summary>힌트 4. 입력창 비우기</summary>

`input`이 state를 보여주고 있으니, state를 빈 문자열 `""`로 바꾸면 입력창도 비워집니다.

</details>

## 완료 체크

- [ ] 빈 칸으로 제출하면 알림이 뜨고 책은 추가되지 않는다.
- [ ] 책을 추가하면 새로고침 없이 목록 맨 아래에 나타난다.
- [ ] 추가한 뒤 입력창이 비워진다.
- [ ] 직접 새로고침해도 추가한 책이 남아 있다.

## 다음 문제로 이동하기

```bash
git add .
git commit -m "problem-2 풀이"
git switch -c problem-3
git reset --hard origin/problem-3
npm run dev
```

> `git reset --hard`는 지금 코드를 다음 문제의 시작 코드로 덮어씌웁니다. 커밋하지 않은 풀이는 사라지니 **커밋을 꼭 먼저** 하세요!
