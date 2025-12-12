import HeadButton from "./HeadButton";

export default function Header({ onFilterChange }) {
  return (
    <section className="p-6">
      <section className="flex flex-col items-center gap-4 md:flex-row md:justify-between md:items-center">
        <h1 className="text-center text-3xl font-bold text-white md:text-left">
          App Mini Crud
        </h1>

        <nav className="flex gap-3 md:gap-3">
          <HeadButton label="Todas" onClick={() => onFilterChange("todas")} />
          <HeadButton
            label="Pendentes"
            onClick={() => onFilterChange("pendentes")}
          />
          <HeadButton
            label="Concluídas"
            onClick={() => onFilterChange("concluidas")}
          />
        </nav>
      </section>

      <article className="mt-4 hidden md:block">
        <p className="text-center font-semibold text-2xl text-white">
          Seu gerenciador de tarefas completo
        </p>
      </article>
    </section>
  );
}
