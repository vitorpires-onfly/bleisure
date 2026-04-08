import { useState } from "react";

const statuses = [
  { id: "todos", label: "Todos", color: "bg-primary text-primary-foreground" },
  { id: "compra", label: "Aguardando compra", color: "border border-primary text-primary" },
  { id: "aprovacao", label: "Aguardando aprovação", color: "border border-primary text-primary" },
  { id: "emitido", label: "Emitido", color: "border border-primary text-primary" },
  { id: "expirado", label: "Tempo expirado", color: "border border-primary text-primary" },
  { id: "reprovado", label: "Reprovado", color: "border border-primary text-primary" },
  { id: "erro", label: "Erro", color: "border border-primary text-primary" },
];

const TripStatusTabs = () => {
  const [active, setActive] = useState("todos");

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold text-foreground mb-4">Minha viagem</h2>
      <div className="flex flex-wrap gap-2">
        {statuses.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              active === s.id
                ? "bg-primary text-primary-foreground"
                : "border border-primary text-primary hover:bg-accent"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-center justify-center py-12 text-muted-foreground">
        <p className="text-sm">Nenhuma reserva encontrada</p>
      </div>
    </div>
  );
};

export default TripStatusTabs;
