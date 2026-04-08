import { CalendarIcon, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

const TripDetailsCard = () => {
  return (
    <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden flex flex-col">
      <div className="p-6 space-y-5 flex-1">
        <div>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded"># 00002K</span>
          <h2 className="text-xl font-semibold text-foreground mt-2">Bleisure</h2>
          <div className="flex items-center gap-1.5 text-sm text-primary mt-1">
            <CalendarIcon size={14} />
            <span>15 Abr → 21 Abr</span>
          </div>
        </div>

        <div className="border-t border-border pt-4 space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-2">Viajante</p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-semibold text-accent-foreground">
                LM
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Lucas Moreira</p>
                <p className="text-xs text-muted-foreground">lucas.moreira+99@onfly.com.br</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Motivo da viagem</p>
            <p className="text-sm text-foreground">Teste - Viagem a lazer</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Centro de custos</p>
            <p className="text-sm text-foreground">01.09.01 - Tech Product</p>
          </div>
        </div>

        <Button variant="outline" className="w-full rounded-full gap-2 border-primary text-primary hover:bg-accent">
          <span>Editar detalhes</span>
          <Pencil size={14} />
        </Button>
      </div>

      <div className="bg-muted px-6 py-3 mt-auto">
        <p className="text-xs text-muted-foreground text-center">
          Os dados acima serão usados em todas as reservas desta viagem.
        </p>
      </div>
    </div>
  );
};

export default TripDetailsCard;
