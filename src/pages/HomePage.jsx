import ButtonComponent from "../components/ButtonComponent";
import { Plus } from "lucide-react";
import Header from "../components/Header";
import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function HomePage() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("Todas");
  const [isClosing, setIsClosing] = useState(false);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setIsClosing(true);

    setTimeout(() => {
      setShowModal(false);
      setIsClosing(false);
    }, 300);
  };

  function handleSave(taskData) {
    const newTask = {
      id: taskData.id ?? crypto.randomUUID(),
      title: taskData.title,
      feito: taskData.feito ?? false,
    };

    setTasks((prev) => {
      const exists = prev.some((task) => task.id === newTask.id);
      return exists
        ? prev.map((task) => (task.id === newTask.id ? newTask : task))
        : [...prev, newTask];
    });

    setSelectedTask(null);
    closeModal();
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function handleEdit(task) {
    setSelectedTask(task), setShowModal(true);
  }

  function handleToggleDone(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, feito: !task.feito } : task
      )
    );
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "todas") return true;
    if (filter === "pendentes") return task.feito === false;
    if (filter === "concluidas") return task.feito === true;
  });

  return (
    <section className="flex flex-col min-h-screen bg-slate-600 p-4 md:p-8 gap-4">
      <Header onFilterChange={setFilter} />

      <section className="flex justify-center p-4 gap-3">
        {!showModal && (
          <ButtonComponent
            className="bg-green-700 hover:bg-green-500 rounded-full p-3 text-white font-bold"
            label={<Plus size={32} />}
            onClick={() => openModal()}
          />
        )}

        {showModal && (
          <TaskForm
            selectedTask={selectedTask}
            onSave={handleSave}
            onCancel={closeModal}
          />
        )}
      </section>

      <section>
        <TaskList
          tasks={filteredTasks}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onToggleDone={handleToggleDone}
        />
      </section>
    </section>
  );
}
