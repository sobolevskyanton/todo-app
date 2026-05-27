import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Task } from "./../App";

interface EditPageProps {
  tasks: Task[];
  updateTask: (id: number, newText: string) => void;
}

export default function EditPage({ tasks, updateTask }: EditPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentTask = tasks.find((t) => t.id === Number(id));

  const [editText, setEditText] = useState(currentTask ? currentTask.text : "");

  if (!currentTask) {
    return (
      <div className="text-center py-10">
        <h2 className="text-xl text-gray-700 mb-4">Task not found 🕵️‍♂️</h2>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors"
        >
          Return to HomePage
        </button>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editText.trim()) {
      updateTask(currentTask.id, editText);
      navigate("/");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Edit Task
      </h2>

      <form onSubmit={handleSave} className="flex flex-col gap-4">
        {/* Инпут в стиле главной страницы */}
        <input
          type="text"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all text-gray-700"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          autoFocus
        />

        {/* Кнопки Save и Cancel */}
        <div className="flex gap-3 justify-center mt-2">
          <button
            type="submit"
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors active:scale-95"
          >
            Save
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors active:scale-95"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
