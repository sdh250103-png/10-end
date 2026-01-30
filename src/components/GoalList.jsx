import GoalItem from "./GoalItem";

export default function GoalList({
    goals,
    onUpdate,
    onDelete,
}) {
    return (
        <ul style={{padding: 0}}>
            {
                goals.map((goal) => (
                    <GoalItem
                        key={goal.id}
                        goal={goal}
                        onUpdate={onUpdate}
                        onDelete={onDelete}
                    />
                ))
            }
        </ul>
    )
}