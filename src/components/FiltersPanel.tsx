import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";

const airlines = [
  { id: "azul", name: "Azul Linhas Aéreas", color: "bg-blue-500" },
  { id: "latam", name: "Latam", color: "bg-red-500" },
  { id: "gol", name: "Gol", color: "bg-orange-500" },
];

const classes = [
  { id: "economica", label: "Classe econômica" },
  { id: "franquia", label: "Franquia/Counter" },
];

const stops = [
  { id: "direto", label: "Direto" },
  { id: "1parada", label: "1 parada" },
  { id: "2paradas", label: "2 paradas" },
];

const FiltersPanel = () => {
  const [activeTab, setActiveTab] = useState<"ida" | "volta">("ida");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedClasses, setSelectedClasses] = useState<string[]>(["economica"]);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>(["azul", "latam", "gol"]);
  const [selectedStops, setSelectedStops] = useState<string[]>(["direto", "1parada", "2paradas"]);

  const toggleItem = (list: string[], setList: (v: string[]) => void, id: string) => {
    setList(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  };

  return (
    <div className="bg-card rounded-2xl border border-border p-4 space-y-5 sticky top-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Filtros</h3>
        <div className="flex rounded-full overflow-hidden border border-border">
          <button
            onClick={() => setActiveTab("ida")}
            className={`px-3 py-1 text-xs font-medium transition-colors ${
              activeTab === "ida"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Ida
          </button>
          <button
            onClick={() => setActiveTab("volta")}
            className={`px-3 py-1 text-xs font-medium transition-colors ${
              activeTab === "volta"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Volta
          </button>
        </div>
      </div>

      {/* Classes */}
      <div className="space-y-2">
        {classes.map((c) => (
          <label key={c.id} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
            <Checkbox
              checked={selectedClasses.includes(c.id)}
              onCheckedChange={() => toggleItem(selectedClasses, setSelectedClasses, c.id)}
            />
            {c.label}
          </label>
        ))}
      </div>

      {/* Airlines icons */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium">Companhias</p>
        <div className="flex gap-2">
          {airlines.map((a) => (
            <button
              key={a.id}
              onClick={() => toggleItem(selectedAirlines, setSelectedAirlines, a.id)}
              className={`w-8 h-8 rounded-lg border text-xs font-bold text-primary-foreground flex items-center justify-center transition-opacity ${a.color} ${
                selectedAirlines.includes(a.id) ? "opacity-100" : "opacity-30"
              }`}
            >
              {a.id[0].toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium">Preço</p>
        <Slider
          defaultValue={[0, 5000]}
          max={5000}
          step={100}
          value={priceRange}
          onValueChange={setPriceRange}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>R$ {priceRange[0]}</span>
          <span>R$ {priceRange[1]}</span>
        </div>
      </div>

      {/* Schedule */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium">Horário</p>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>00:00hrs</span>
          <span>23:59hrs</span>
        </div>
      </div>

      {/* Duration */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium">Duração</p>
        <div className="flex gap-2">
          <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">Qualquer</span>
        </div>
      </div>

      {/* Stops */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium">Paradas</p>
        {stops.map((s) => (
          <label key={s.id} className="flex items-center justify-between text-sm text-foreground cursor-pointer">
            <div className="flex items-center gap-2">
              <Checkbox
                checked={selectedStops.includes(s.id)}
                onCheckedChange={() => toggleItem(selectedStops, setSelectedStops, s.id)}
              />
              {s.label}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default FiltersPanel;
