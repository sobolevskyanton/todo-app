import { useNavigate } from "react-router-dom";

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoItemProps {
  task: Task;
  removeTask: (id: number) => void;
  toggleTask: (id: number) => void;
}

export default function ToDoItem({
  task,
  removeTask,
  toggleTask,
}: TodoItemProps) {
  const navigate = useNavigate();
  return (
    // Красивая карточка для каждой задачи с рамкой и анимацией при наведении
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-all">
      {/* Левая часть: Чекбокс и текст */}
      <div className="flex items-center gap-4 overflow-hidden">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-5 h-5 cursor-pointer accent-blue-500"
        />
        <span
          className={`text-lg truncate ${
            task.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {task.text}
        </span>
      </div>

      {/* Правая часть: Кнопки с эмодзи */}
      <div className="flex gap-2 ml-2">
        <button
          className="p-2 bg-gray-100 hover:bg-blue-100 rounded-lg transition-colors"
          onClick={() => navigate(`/edit/${task.id}`)}
        >
          ✏️
        </button>
        <button
          className="p-2 bg-gray-100 hover:bg-red-100 rounded-lg transition-colors"
          onClick={() => removeTask(task.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
