import { useState, useEffect } from "react";
//import "./App.css";
import "./components/ToDoItem";
import ToDoItem from "./components/ToDoItem";
import ToDoForm from "./components/ToDoForm";
import EditPage from "./components/EditPage";
import { Routes, Route } from "react-router-dom";

const API_URL = "http://localhost:5000/tasks";

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error("Не удалось загрузить задачи с сервера:", error);
      }
    };

    loadTasks();
  }, []);

  const removeTask = async (taskId: number) => {
    try {
      await fetch(`${API_URL}/${taskId}`, {
        method: "DELETE",
      });

      // Убираем задачу с экрана после успешного удаления из файла
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } catch (error) {
      console.error("Ошибка при удалении задачи:", error);
    }
  };

  const addTask = async (inputValue: string) => {
    const newTask: Task = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });
      const savedTask = await response.json();

      // Обновляем экран только после того, как сервер успешно сохранил файл
      setTasks((prev) => [...prev, savedTask]);
    } catch (error) {
      console.error("Ошибка при добавлении задачи:", error);
    }
  };

  const toggleTask = async (taskId: number) => {
    // Находим задачу, статус которой хотим изменить
    const targetTask = tasks.find((t) => t.id === taskId);
    if (!targetTask) return;

    try {
      // Отправляем на сервер только то поле, которое изменилось
      await fetch(`${API_URL}/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !targetTask.completed }),
      });

      // Если сервер согласен, меняем статус на клиенте
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, completed: !t.completed } : t,
        ),
      );
    } catch (error) {
      console.error("Ошибка при изменении статуса задачи:", error);
    }
  };

  const updateTask = async (id: number, newText: string) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newText }),
      });

      setTasks((prev) =>
        prev.map((task) =>
          task.id === id ? { ...task, text: newText } : task,
        ),
      );
    } catch (error) {
      console.error("Ошибка при обновлении текста задачи:", error);
    }
  };

  return (
    // min-h-screen делает фон на весь экран, bg-gray-100 дает светло-серый цвет, py-10 делает отступы сверху и снизу
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      {/* max-w-md ограничивает ширину (чтобы не растягивалось на весь экран), mx-auto центрирует, bg-white делает карточку белой, shadow-lg дает красивую тень */}
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-8">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
          To Do App
        </h1>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <ToDoForm addTask={addTask} />
                <div className="flex flex-col gap-3">
                  {tasks.map((task) => (
                    <ToDoItem
                      key={task.id}
                      task={task}
                      removeTask={removeTask}
                      toggleTask={toggleTask}
                    />
                  ))}
                </div>
              </>
            }
          />
          <Route
            path="/edit/:id"
            element={<EditPage tasks={tasks} updateTask={updateTask} />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
