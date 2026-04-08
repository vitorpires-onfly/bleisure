import { useState } from "react";
import { format, getDay, addDays, subDays, isSameDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Plane,
  Hotel,
  ArrowRightLeft,
  CalendarIcon,
  Search,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "aereo", label: "Aéreo", icon: Plane },
  { id: "hotel", label: "Hotel", icon: Hotel },
];

interface Holiday {
  date: string;
  name: string;
  type: string;
}

const SearchCard = () => {
  const [activeTab, setActiveTab] = useState("aereo");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState<Date>();
  const [returnDate, setReturnDate] = useState<Date>();
  const [showHolidayModal, setShowHolidayModal] = useState(false);
  const [holidayInfo, setHolidayInfo] = useState<string[]>([]);

  const swapLocations = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const fetchHolidays = async (year: number): Promise<Holiday[]> => {
    const res = await fetch(`https://brasilapi.com.br/api/feriados/v1/${year}`);
    if (!res.ok) return [];
    return res.json();
  };

  const handleSearch = async () => {
    if (!departureDate || !returnDate) return;

    const years = new Set([departureDate.getFullYear(), returnDate.getFullYear()]);
    const allHolidays: Holiday[] = [];
    for (const year of years) {
      const h = await fetchHolidays(year);
      allHolidays.push(...h);
    }

    const reasons: string[] = [];

    if (getDay(departureDate) === 1) {
      reasons.push("A data de ida cai em uma segunda-feira");
    }
    if (getDay(returnDate) === 5) {
      reasons.push("A data de volta cai em uma sexta-feira");
    }

    for (const h of allHolidays) {
      const hDate = new Date(h.date + "T00:00:00");
      const dayBefore = subDays(hDate, 1);
      const dayAfter = addDays(hDate, 1);

      if (
        isSameDay(departureDate, hDate) ||
        isSameDay(returnDate, hDate) ||
        isSameDay(departureDate, dayBefore) ||
        isSameDay(departureDate, dayAfter) ||
        isSameDay(returnDate, dayBefore) ||
        isSameDay(returnDate, dayAfter)
      ) {
        reasons.push(`Próximo ao feriado: ${h.name} (${format(hDate, "dd/MM/yyyy")})`);
      }
    }

    if (reasons.length > 0) {
      setHolidayInfo(reasons);
      setShowHolidayModal(true);
    }
  };

  return (
    <>
      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-border">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon size={18} />
                {tab.label}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {/* Ida e volta badge */}
          <div className="mb-4">
            <span className="inline-block bg-primary text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full">
              Ida e volta
            </span>
          </div>

          {/* Labels */}
          <div className="grid grid-cols-[1fr_auto_1fr_1fr] gap-0 mb-1">
            <span className="text-xs text-muted-foreground font-medium">Origem</span>
            <span></span>
            <span className="text-xs text-muted-foreground font-medium">Destino</span>
            <span className="text-xs text-muted-foreground font-medium">Data</span>
          </div>

          {/* Search Fields - inline like reference */}
          <div className="grid grid-cols-[1fr_auto_1fr_1fr] gap-0 items-center">
            {/* Origin */}
            <div className="border border-border rounded-l-lg p-3 flex items-center gap-2 h-12">
              <MapPin size={16} className="text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="Aeroporto Internacional de..."
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none truncate"
              />
            </div>

            {/* Swap button */}
            <button
              onClick={swapLocations}
              className="w-10 h-10 border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors mx-1"
            >
              <ArrowRightLeft size={14} />
            </button>

            {/* Destination */}
            <div className="border border-border rounded-lg p-3 flex items-center gap-2 h-12">
              <MapPin size={16} className="text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="Aeroporto Internacional de..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none truncate"
              />
            </div>

            {/* Date range */}
            <Popover>
              <PopoverTrigger asChild>
                <button className="border border-border rounded-r-lg p-3 flex items-center gap-2 h-12 ml-1 text-left w-full hover:border-primary transition-colors">
                  <CalendarIcon size={16} className="text-muted-foreground shrink-0" />
                  <span className={cn("text-sm truncate", departureDate && returnDate ? "text-foreground" : "text-muted-foreground")}>
                    {departureDate && returnDate
                      ? `${format(departureDate, "dd/MM/yyyy")} - ${format(returnDate, "dd/MM/yyyy")}`
                      : "Selecione as datas"}
                  </span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <div className="p-3 space-y-3">
                  <p className="text-xs font-medium text-muted-foreground">Data de ida</p>
                  <Calendar
                    mode="single"
                    selected={departureDate}
                    onSelect={setDepartureDate}
                    disabled={(date) => date < new Date()}
                    initialFocus
                    className="pointer-events-auto"
                  />
                  <p className="text-xs font-medium text-muted-foreground">Data de volta</p>
                  <Calendar
                    mode="single"
                    selected={returnDate}
                    onSelect={setReturnDate}
                    disabled={(date) => date < (departureDate || new Date())}
                    className="pointer-events-auto"
                  />
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Search Button */}
          <div className="flex justify-end mt-4">
            <Button
              className="h-11 px-6 text-sm font-semibold rounded-full gap-2"
              onClick={handleSearch}
            >
              <Search size={16} />
              Buscar
            </Button>
          </div>
        </div>
      </div>

      {/* Holiday Modal */}
      <Dialog open={showHolidayModal} onOpenChange={setShowHolidayModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl">🎉 Feriado</DialogTitle>
            <DialogDescription className="pt-2 space-y-1">
              {holidayInfo.map((info, i) => (
                <p key={i}>• {info}</p>
              ))}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SearchCard;
