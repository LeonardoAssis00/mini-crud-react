import { useState } from "react";

export default function TaskForm({ selectedTask, onCancel, onSave }) {
  const [title, setTitle] = useState(selectedTask?.title ?? "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: selectedTask?.id,
      title: title.trim(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 bg-white p-8 rounded-md shadow-md"
    >
      <label className="text-black font-bold">Titulo da tarefa</label>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Digite o titulo da tarefa"
        className="border p-2 rounded-md text-black"
      />

      <div className="flex justify-between mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-400 hover:bg-gray-300 text-black rounded-md px-4 py-2"
        >
          Cancelar
        </button>

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-500 text-white rounded-md px-4 py-2"
        >
          Salvar
        </button>
      </div>
    </form>
  );
}
