import GoalForm from "./GoalForm";
import GoalList from "./GoalList";

export default function GoalSection({
    goals,
    onAdd,
    onUpdate,
    onDelete,
}) {
    /**
     * Goal 도메인 UI 묶음
     * App에서 내려준 goals 데이터를 하위 컴포넌트로 전달
     */
    return (
        <section style={{marginBottom: 32}}>
            <h2>목표 관리</h2>
            <GoalForm
                onAdd={onAdd}
            />
            <GoalList
                goals={goals}
                onUpdate={onUpdate}
                onDelete={onDelete}
            />
        </section>
    )
}