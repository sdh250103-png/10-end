import { useEffect, useState } from "react"
import TodoSection from "./components/TodoSection";
import GoalSection from "./components/GoalSection";

/**
 * localStorage
 * 
 * localStorage.getItem('key') -> 값을 불러오고
 * localStorage.setItem('key') -> 값을 설정
 * -> 문자열만 저장
 */
function App() {
  /**
   * todos 상태구조
   * - id: 고유값
   * - text: 할 일 내용
   * - completed: 완료 여부
   * 
   * 배열 + 객체 구조
   */
  // 초기 값을 localStorage를 확인해서 설정
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  /**
   * goals의 상태구조
   * - id: 고유값
   * - title: 제목
   * - progress: 목표 요구치
   * - target: 목표
   */
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('goals');
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  /**
   * todos, goals가 수정될 때 실행되도록 useEffect 사용
   */
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));  
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));  
  }, [goals]);

  /**
   * 할 일 추가 함수
   * -> 기존 배열을 직접 수정하지 않고
   * -> 새 배열을 만들어 setTodos에 전달해야 React가 변경 감지함.
   */
  const addTodo = (text) => {
    if (text === '') return;
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    }
    /**
     * useState의 set 함수에 callback함수를 넣으면 인자로 기존값(state)이 들어감
     */
    setTodos((before) => [...before, newTodo]);
  }

  /**
   * 완료 토글
   * -> map으로 배열을 새로 만들면서
   * -> 특정 id만 수정
   */
  const toggleTodo = (id) => {
    setTodos((before) => {
      return before.map((todo) => {
        return todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      })
    })
  }

  /**
   * 삭제
   * -> filter로 특정 id 제거
   */
  const deleteTodo = (id) => {
    setTodos((before) => before.filter((todo) => todo.id !== id));
  }


  const addGoal = (title) => {
    setGoals((before) => [
      ...before,
      {
        id: Date.now(),
        title,
        progress: 0,
        target: 100,
      }
    ])
  }

  const deleteGoal = (id) => {
    setGoals((before) => before.filter((goal) => goal.id !== id));
  }

  const updateGoalProgress = (id, amount) => {
    setGoals((before) => {
      return before.map((goal) => {
        if (goal.id === id) {
          return {
            ...goal,
            progress: Math.min(goal.progress + amount, goal.target)
          }
        }
        return goal;
      })
    })
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>학생 생활 관리 대시보드</h1>
      <TodoSection
        todos={todos}
        onAdd={addTodo}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
      <GoalSection
        goals={goals}
        onAdd={addGoal}
        onUpdate={updateGoalProgress}
        onDelete={deleteGoal}
      />
    </main>
  )
}

export default App