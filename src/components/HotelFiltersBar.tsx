import { Search, ChevronDown, Heart, ShieldCheck, AlertTriangle, FileCheck, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

const policyTags = [
  { id: "auto", label: "Aprovação automática", icon: ShieldCheck, color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
  { id: "violation", label: "Violação de política", icon: AlertTriangle, color: "text-orange-600 bg-orange-50 border-orange-200" },
  { id: "policy", label: "Buscado pela política", icon: FileCheck, color: "text-primary bg-accent border-primary/20" },
  { id: "best", label: "Melhores políticas", icon: Award, color: "text-primary bg-accent border-primary/20" },
];

const sortOptions = ["Recomendado", "Preço", "Nome", "Estrelas", "Favoritos"];

const HotelFiltersBar = () => {
  const [activeSort, setActiveSort] = useState("Recomendado");
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const toggleTag = (id: string) => {
    setActiveTags((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-4 space-y-3">
      {/* Filter row */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search by name */}
        <div className="flex items-center gap-2 border border-border rounded-lg px-3 py-2 bg-card min-w-[220px]">
          <Search size={14} className="text-muted-foreground" />
          <input
            type="text"
            placeholder="Pesquisar por nome do hotel"
            className="text-sm bg-transparent outline-none flex-1 text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Dropdown filters */}
        {["Preços", "Facilidades", "Estrelas", "Bairros"].map((filter) => (
          <button
            key={filter}
            className="flex items-center gap-1.5 border border-border rounded-lg px-3 py-2 bg-card text-sm text-foreground hover:bg-accent transition-colors"
          >
            {filter}
            <ChevronDown size={14} className="text-muted-foreground" />
          </button>
        ))}

        {/* Favorites checkbox */}
        <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
          <Checkbox />
          <Heart size={14} className="text-muted-foreground" />
          Somente Favoritos
        </label>
      </div>

      {/* Policy tags */}
      <div className="flex items-center gap-2 flex-wrap">
        {policyTags.map((tag) => {
          const Icon = tag.icon;
          const isActive = activeTags.includes(tag.id);
          return (
            <button
              key={tag.id}
              onClick={() => toggleTag(tag.id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
                isActive ? tag.color : "text-muted-foreground bg-card border-border hover:bg-accent"
              )}
            >
              <Icon size={12} />
              {tag.label}
            </button>
          );
        })}

        <div className="h-4 w-px bg-border mx-1" />

        {/* Sort options */}
        {sortOptions.map((opt) => (
          <button
            key={opt}
            onClick={() => setActiveSort(opt)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
              activeSort === opt
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent"
            )}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">133</span> acomodações encontradas em{" "}
        <span className="font-semibold text-foreground">Fortaleza</span>
      </p>
    </div>
  );
};

export default HotelFiltersBar;
