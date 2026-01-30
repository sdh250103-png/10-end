import { useState } from "react";

export default function TodoForm({ onAdd }) {
    /**
     * 입력창 상태는 이 컴포넌트 내부 책임 (책임 분리)
     */
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text === '') return;
        onAdd(text);
        setText('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={text}
                placeholder="할 일을 입력하세요"
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">추가</button>
        </form>
    )
}