import { MapPin, CalendarIcon, Search, ArrowRightLeft } from "lucide-react";

interface CompactSearchBarProps {
  origin: string;
  destination: string;
}

const CompactSearchBar = ({ origin, destination }: CompactSearchBarProps) => {
  return (
    <div className="bg-primary px-6 py-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-card rounded-xl p-3 flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-foreground border-r border-border flex-1">
            <MapPin size={14} className="text-muted-foreground shrink-0" />
            <span className="truncate">{origin}</span>
          </div>
          <button className="p-1.5 text-muted-foreground hover:text-foreground">
            <ArrowRightLeft size={14} />
          </button>
          <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-foreground border-r border-border flex-1">
            <MapPin size={14} className="text-muted-foreground shrink-0" />
            <span className="truncate">{destination}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-foreground border-r border-border">
            <CalendarIcon size={14} className="text-muted-foreground shrink-0" />
            <span>15/04/2026 - 21/04/2026</span>
          </div>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 hover:bg-primary/90 transition-colors shrink-0">
            <Search size={14} />
            Alterar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompactSearchBar;
