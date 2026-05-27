import { useState } from "react";

export default function ToDoForm({
  addTask,
}: {
  addTask: (text: string) => void;
}) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addTask(text);
      setText("");
    }
  };

  return (
    // flex и gap-3 заменяют наш старый .add-form, выстраивая элементы в ряд с отступом
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task..."
        /* Магия Tailwind для инпута 👇 */
        className="grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all text-gray-700"
      />

      <button
        type="submit"
        /* Магия Tailwind для кнопки 👇 */
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors active:scale-95"
      >
        Add
      </button>
    </form>
  );
}
