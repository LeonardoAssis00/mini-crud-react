import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onDelete, onEdit, onToggleDone }) {
  return (
    <section className="min-h-screen flex justify-center gap-3 p-3">
      <section className="bg-slate-300 flex flex-col gap-2 max-w-sm w-full p-4 rounded-xl shadow-md">
        {tasks.length === 0 ? (
          <p className="text-gray-600 text-center">Nenhuma tarefa encontrada</p>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={onDelete}
              onEdit={onEdit}
              onToggleDone={onToggleDone}
            />
          ))
        )}
      </section>
    </section>
  );
}
