import { useState } from 'react';

export default function TaskItem({ task, onToggleTask, onDeleteTask, onEditTask }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(task.text);

    const handleSave = () => {
        onEditTask(task.id, newText);
        setIsEditing(false);
    };

    return (
        <div className="task-item">
            <input 
                type="checkbox" 
                checked={task.completed} 
                onChange={() => onToggleTask(task.id)} 
            />
            
            {isEditing ? (
                <>
                    <input 
                        value={newText} 
                        onChange={(e) => setNewText(e.target.value)} 
                        style={{flex: 1}}
                    />
                    <button className="btn-save" onClick={handleSave}>שמור</button>
                    <button className="btn-cancel" onClick={() => setIsEditing(false)}>ביטול</button>
                </>
            ) : (
                <>
                    <span style={{ 
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? '#888' : 'inherit'
                    }}>
                        {task.text}
                    </span>
                    <button className="btn-edit" onClick={() => setIsEditing(true)}>ערוך</button>
                    <button className="btn-delete" onClick={() => onDeleteTask(task.id)}>מחק</button>
                </>
            )}
        </div>
    );
}