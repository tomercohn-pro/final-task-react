import TaskItem from './TaskItem'

export default function TaskList({ tasks, onToggleTask, onDeleteTask, onEditTask }) {
    return (
        <div className="task-list">
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} onToggleTask={onToggleTask} onDeleteTask={onDeleteTask} onEditTask={onEditTask} />
            ))}
        </div>
    )
}