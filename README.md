# 문제 5. 컴포넌트 분리하기

권장 시간: 15분

앱의 모든 기능이 완성되어 있습니다! 그런데 코드를 보면 같은 모양이 반복되거나, 한 파일이 너무 길어요.
**화면과 동작은 그대로 두고** 코드만 작은 컴포넌트로 나눠 보세요.

## 요구사항

쉬운 것부터 순서대로 진행합니다. 새 파일은 모두 `src/components` 폴더에 직접 만드세요.

1. **`Loading.jsx`** (props 없음)
   - `HomePage`와 `BookDetailPage`에서 반복되는 `<p>불러오는 중...</p>`를 분리합니다.
2. **`BookItem.jsx`** (값과 함수를 props로 받기)
   - `HomePage`의 `<li>...</li>` 부분을 분리합니다.
   - props: `book`, `isFavorite`, `onToggle`
3. **`TextField.jsx`** (폼에서 재사용하기)
   - `BookNewPage`에서 두 번 반복되는 `<label>...</label>` 부분을 분리합니다.
   - props: `label`, `value`, `onChange`

완성하면 이렇게 사용할 수 있어야 합니다.

```jsx
<Loading />

<BookItem
  key={book.id}
  book={book}
  isFavorite={favoriteIds.includes(book.id)}
  onToggle={() => toggleFavorite(book.id)}
/>

<TextField
  label="제목"
  value={title}
  onChange={(event) => setTitle(event.target.value)}
/>
```

## 미니 복습

**props**: 부모가 자식에게 값이나 함수를 전달하는 방법입니다.

```jsx
// 자식: 받아서 사용하기
function UserCard({ name, onDelete }) {
  return (
    <div>
      <p>{name}</p>
      <button onClick={onDelete}>삭제</button>
    </div>
  );
}

export default UserCard;
```

```jsx
// 부모: 전달하기
<UserCard name="철수" onDelete={() => deleteUser(1)} />
```

**분리하는 순서**: 새 파일 만들기 → JSX 옮기기 → 빨간 줄이 생기는 값을 props로 받기 → 부모에서 불러와 사용하기

## 막힐 때 보는 힌트

<details>
<summary>힌트 1. key는 어디에 써야 할까?</summary>

`map` 안에서 바로 반환하는 태그에 씁니다. `<li>`에 있던 `key`를 지우고 `<BookItem key={book.id} ... />`에 적어 주세요.

</details>

<details>
<summary>힌트 2. Link is not defined 에러가 나요</summary>

`Link`를 사용하는 코드가 `BookItem.jsx`로 옮겨졌으니, import도 그 파일에 있어야 합니다.

</details>

<details>
<summary>힌트 3. BookItem의 버튼은 어떻게 바뀌나요?</summary>

`favoriteIds.includes(book.id)` 대신 `isFavorite`을, `() => toggleFavorite(book.id)` 대신 `onToggle`을 사용합니다.

</details>

## 완료 체크

- [ ] `src/components`에 `Loading.jsx`, `BookItem.jsx`, `TextField.jsx`가 있다.
- [ ] 목록, 찜, 상세 이동, 책 추가가 분리하기 전과 똑같이 동작한다.
- [ ] 브라우저 Console에 `key` 경고가 없다.

## 다음 문제로 이동하기

```bash
git add .
git commit -m "problem-5 풀이"
git switch -c problem-6
git reset --hard origin/problem-6
npm run dev
```

> `git reset --hard`는 지금 코드를 다음 문제의 시작 코드로 덮어씌웁니다. 커밋하지 않은 풀이는 사라지니 **커밋을 꼭 먼저** 하세요!
