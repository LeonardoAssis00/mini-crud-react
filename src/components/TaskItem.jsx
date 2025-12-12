import { Trash2 } from "lucide-react";
import { SquarePen } from "lucide-react";

export default function TaskItem({ task, onDelete, onEdit, onToggleDone }) {
  return (
    <section
      onClick={() => onToggleDone(task.id)}
      className={`cursor-pointer transition shadow-sm hover:shadow-md flex justify-between rounded-lg p-3 ${
        task.feito
          ? "bg-green-200 line-through opacity-70"
          : "bg-slate-100 hover:bg-slate-200"
      }`}
    >
      <section className="flex flex-col gap-1">
        <p className="text-black font-semibold">{task.title}</p>
        <span className="text-xs text-gray-500">
          {task.feito ? "Concluida" : "Pendente"}
        </span>
      </section>

      <section className="flex gap-2 p-3 ">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(task);
          }}
          className="cursor-pointer bg-blue-400 hover:bg-blue-500 rounded-full p-1"
        >
          <SquarePen size={20} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="cursor-pointer bg-red-400 hover:bg-red-500 rounded-full p-1"
        >
          <Trash2 size={20} />
        </button>
      </section>
    </section>
  );
}
