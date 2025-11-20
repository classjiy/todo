import { useState } from 'react';
import './App.css'
import TodoItem from './component/TodoItem'

const mockdata = [
  { id: 0, content: "리액트 공부하기" },
  { id: 1, content: "자격증 준비하기" },
  { id: 2, content: "야채 손질하기" },
  { id: 3, content: "레퍼런스 분석하기" },
];

function App() {
  const parsedData = JSON.parse(localStorage.getItem("todos"));
  const [todos, setTodos] = useState(parsedData || []);
  const [content, setContent] = useState("");

  localStorage.setItem("todos", JSON.stringify(todos));

  const onContent = (e) => {
    setContent(e.target.value);
  }

  // 추가버튼 클릭시 실행 함수
  const onAdd = () => {
    if (content === "") {
      return; // 입력칸이 비어있을때 실행 방지
    }
    setTodos((prevTodos) => { return [...prevTodos, { id: Date.now(), content: content }] });
    setContent(""); // 입력칸 비우기
  }

  const onEnter = (e) => {
    if (e.key === "Enter") {
      onAdd();
    }
  }

  // 할일 리스트 삭제 함수
  const onDelete = (targetID) => {
    setTodos((prevTodos) => {
      return prevTodos.filter((item) => {
        return item.id !== targetID
      });
    });
  }


  return (
    <>
      <div id="wrap">
        <div className="inner">
          <h1>My Todo List</h1>
          <div className="add">
            <input onKeyDown={onEnter} value={content} onChange={onContent} type="text" placeholder='할 일을 입력하세요!' />
            <button onClick={onAdd}>추가</button>
          </div>
          <div className="list">
            {todos.map(({ id, content }) => {
              return <TodoItem onDelete={onDelete} key={id} id={id} content={content}></TodoItem>
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default App
