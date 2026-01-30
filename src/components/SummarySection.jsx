// components/SummarySection

/**
 * todo와 goal 이 두가지로 전체 완료율
 * 
 * 
 * props
 * - todos
 * -goals
 */
export default function SummartSection({ todos, goals }) {
   const totaTodos = todos.length;
   const completedTodos = todos.filter(t => t.completed).length;


   const todoRate = totalTodos === 0 ? 0 : 
       Math.round((completedTodos / totalRate ) * 100)
   ;
   const goalRate = goals.length === 0 ? 0 :
        Math.round(
            goals.reduce((sum, goal) => sum + (goal.progress / goal.target * 100
            ) 
        )
   const totaRate = Math.round((todoRate + goalRate) / 2);
   
   return (
    <section>
        <h2>전체 진행 현황</h2>
        <div>
            <p>할 일 완료율: {todoRate}%</p>
            <progress value={todoRate} max={ 100 }/>
        </div>
        <div>
            <p>목표 달성률: {todoRate}%</p>
            <progress value={todoRate} max={ 100 }/>
        </div>
        <hr />
        <div>
            <strong>전체 완료율: {totalRate}%</strong>
            <progress value={totaRate} max={ 100 }/>
        </div>
    </section>
   )

}