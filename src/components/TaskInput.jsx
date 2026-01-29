import { useState } from 'react'

export default function TaskInput({ onAddTask }) {
    const [inputValue, setInputValue] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (inputValue.trim()) {
            onAddTask(inputValue.trim())
            setInputValue('')
        }
    }

    return (
        <form onSubmit={handleSubmit} className="task-input">
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="הוסף משימה חדשה"
            />
            <button type="submit">הוסף</button>
        </form>
    )
}