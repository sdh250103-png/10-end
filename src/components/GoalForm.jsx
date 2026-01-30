import { useState } from "react";

export default function GoalForm({onAdd}) {
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
            if (title === '') return;
        onAdd(title);
        setTitle('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={title}
                placeholder="목표를 입력하세요 (예: 영어 단어 100개)"
                onChange={(e) => setTitle(e.target.value)}
            />
            <button type="submit">추가</button>
        </form>
    )
}