
/**
 * GoalItem 역할
 * - 하나의 목표 표시
 * - 진행도 증가/삭제 기능 제공
 */
export default function GoalItem({
    goal,
    onUpdate,
    onDelete
}) {
    const percentage = Math.round((goal.progress / goal.target) * 100);

    return (
        <li>
            <strong>{ goal.title }</strong>
            <div style={{marginBottom: 8}}>
                <progress value={goal.progress} max={goal.target} />
                <span style={{ marginLeft: 8 }}>{ percentage }%</span>
            </div>
            <div>
                <button onClick={() => onUpdate(goal.id, 10)}>+10%</button>
                <button onClick={() => onUpdate(goal.id, 25)}>+25%</button>
                <button onClick={() => onDelete(goal.id)}>삭제</button>
            </div>
        </li>
    )
}