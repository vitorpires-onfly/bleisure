import { Plane, Hotel, Sparkles, MapPin, CalendarIcon, Users, Search, BedDouble } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const tabs = [
  { id: "aereo", label: "Aéreo", icon: Plane },
  { id: "hotel", label: "Hotel", icon: Hotel },
  { id: "assistente", label: "Assistente by AI", icon: Sparkles },
];

const HotelCompactSearchBar = () => {
  const [activeTab, setActiveTab] = useState("hotel");

  return (
    <div className="bg-primary px-6 py-4">
      <div className="max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="flex items-center gap-1 mb-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary-foreground text-primary"
                    : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
                )}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search fields */}
        <div className="bg-card rounded-xl p-3 flex items-center gap-2">
          {/* Trip type badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent text-accent-foreground rounded-lg text-xs font-medium shrink-0">
            <BedDouble size={12} />
            Bleisure #00024
          </div>

          <div className="h-6 w-px bg-border" />

          {/* Destination */}
          <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-foreground flex-1">
            <MapPin size={14} className="text-muted-foreground shrink-0" />
            <span className="truncate">Fortaleza, CE - Brasil</span>
          </div>

          <div className="h-6 w-px bg-border" />

          {/* Dates */}
          <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-foreground">
            <CalendarIcon size={14} className="text-muted-foreground shrink-0" />
            <span>15/04/2026 - 21/04/2026</span>
          </div>

          <div className="h-6 w-px bg-border" />

          {/* Guests */}
          <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-foreground">
            <Users size={14} className="text-muted-foreground shrink-0" />
            <span>1 hóspede</span>
          </div>

          <div className="h-6 w-px bg-border" />

          {/* Rooms */}
          <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-foreground">
            <BedDouble size={14} className="text-muted-foreground shrink-0" />
            <span>1 quarto</span>
          </div>

          {/* Search button */}
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 hover:bg-primary/90 transition-colors shrink-0">
            <Search size={14} />
            Alterar
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCompactSearchBar;
