import { useState } from "react";
import { format, getDay, addDays, subDays, isSameDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Plane,
  Hotel,
  ArrowRightLeft,
  CalendarIcon,
  Users,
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

const Index = () => {
  const [activeTab, setActiveTab] = useState("aereo");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState<Date>();
  const [returnDate, setReturnDate] = useState<Date>();
  const [showHolidayModal, setShowHolidayModal] = useState(false);
  const [holidayInfo, setHolidayInfo] = useState<string[]>([]);
  const passengers = 1;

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

    // Check if departure is Monday (1) or return is Friday (5)
    if (getDay(departureDate) === 1) {
      reasons.push("A data de ida cai em uma segunda-feira");
    }
    if (getDay(returnDate) === 5) {
      reasons.push("A data de volta cai em uma sexta-feira");
    }

    // Check adjacency to holidays
    const holidayDates = allHolidays.map((h) => new Date(h.date + "T00:00:00"));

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary px-6 pt-8 pb-28">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-primary-foreground">
              Onfly
            </h1>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <span className="text-sm font-semibold text-primary-foreground">
                  V
                </span>
              </div>
            </div>
          </div>
          <h2 className="text-xl text-primary-foreground/90 font-medium">
            Vitor, vamos viajar? ✈️
          </h2>
          <p className="text-primary-foreground/60 text-sm mt-1">
            Encontre as melhores opções de voos para sua viagem
          </p>
        </div>
      </div>

      {/* Search Card */}
      <div className="max-w-5xl mx-auto px-6 -mt-20">
        <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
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
            {/* Search Fields */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-0 md:gap-0 mb-4">
              <div className="relative border border-border rounded-l-xl p-4 focus-within:border-primary focus-within:ring-1 focus-within:ring-ring transition-colors">
                <label className="text-xs text-muted-foreground font-medium block mb-1">
                  Origem
                </label>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-muted-foreground shrink-0" />
                  <input
                    type="text"
                    placeholder="De onde você vai sair?"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-center z-10 -mx-4 md:-mx-4">
                <button
                  onClick={swapLocations}
                  className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors"
                >
                  <ArrowRightLeft size={16} />
                </button>
              </div>

              <div className="relative border border-border rounded-r-xl p-4 focus-within:border-primary focus-within:ring-1 focus-within:ring-ring transition-colors">
                <label className="text-xs text-muted-foreground font-medium block mb-1">
                  Destino
                </label>
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-muted-foreground shrink-0" />
                  <input
                    type="text"
                    placeholder="Para onde você vai?"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Date and Passengers Row */}
            <div className="grid gap-4 mb-6 grid-cols-1 md:grid-cols-[1fr_1fr_auto]">
              <Popover>
                <PopoverTrigger asChild>
                  <button className="border border-border rounded-xl p-4 text-left hover:border-primary transition-colors w-full">
                    <label className="text-xs text-muted-foreground font-medium block mb-1">
                      Data de ida
                    </label>
                    <div className="flex items-center gap-2">
                      <CalendarIcon size={18} className="text-muted-foreground shrink-0" />
                      <span className={cn("text-sm", departureDate ? "text-foreground" : "text-muted-foreground")}>
                        {departureDate
                          ? format(departureDate, "dd 'de' MMM, yyyy", { locale: ptBR })
                          : "Selecione a data"}
                      </span>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={departureDate}
                    onSelect={setDepartureDate}
                    disabled={(date) => date < new Date()}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>

              <Popover>
                <PopoverTrigger asChild>
                  <button className="border border-border rounded-xl p-4 text-left hover:border-primary transition-colors w-full">
                    <label className="text-xs text-muted-foreground font-medium block mb-1">
                      Data de volta
                    </label>
                    <div className="flex items-center gap-2">
                      <CalendarIcon size={18} className="text-muted-foreground shrink-0" />
                      <span className={cn("text-sm", returnDate ? "text-foreground" : "text-muted-foreground")}>
                        {returnDate
                          ? format(returnDate, "dd 'de' MMM, yyyy", { locale: ptBR })
                          : "Selecione a data"}
                      </span>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={returnDate}
                    onSelect={setReturnDate}
                    disabled={(date) => date < (departureDate || new Date())}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>

              <div className="border border-border rounded-xl p-4 min-w-[180px]">
                <label className="text-xs text-muted-foreground font-medium block mb-1">
                  Passageiros
                </label>
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-muted-foreground shrink-0" />
                  <span className="text-sm text-foreground">
                    {passengers} {passengers === 1 ? "adulto" : "adultos"}
                  </span>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <Button
              className="w-full h-12 text-base font-semibold rounded-xl gap-2"
              onClick={handleSearch}
            >
              <Search size={18} />
              Buscar voos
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
    </div>
  );
};

export default Index;
