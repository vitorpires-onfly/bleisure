import Navbar from "@/components/Navbar";
import CompactSearchBar from "@/components/CompactSearchBar";
import FiltersPanel from "@/components/FiltersPanel";
import FlightCard from "@/components/FlightCard";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { createQuote } from "@/services/quoteService";
import { format } from "date-fns";

const filterTabs = [
  { id: "empresa", label: "Opções de empresa", active: true },
  { id: "politica", label: "Seleção de política", active: false },
  { id: "pre-politica", label: "Emissão pré-política", active: false },
];

const AIRLINE_COLORS: Record<string, string> = {
  AD: "bg-blue-500",
  LA: "bg-red-500",
  G3: "bg-orange-500",
};

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}min`;
}

function formatTime(datetime: string): string {
  return datetime.slice(11, 16);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapFlightOption(option: any) {
  return {
    airlineCode: option.ciaManaging.code,
    airlineName: option.ciaManaging.name,
    airlineColor: AIRLINE_COLORS[option.ciaManaging.code] || "bg-gray-500",
    flightNumber: `${option.ciaManaging.code} ${option.flightNumber}`,
    departureTime: formatTime(option.departure),
    departureCode: option.from.code,
    arrivalTime: formatTime(option.arrival),
    arrivalCode: option.to.code,
    duration: formatDuration(option.duration),
    stops: option.stopsCount,
    stopLabel: option.stopsCount > 0 ? `${option.stopsCount} ${option.stopsCount === 1 ? "parada" : "paradas"}` : undefined,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapQuoteToFlights(responseData: any[]) {
  return responseData.map((group, i) => {
    const cheapestFare = group.fares[0];
    const outbounds = group.options.outbounds;
    const inbounds = group.options.inbounds;

    return {
      outbound: {
        from: outbounds[0]?.from.code || group.from.code,
        fromCity: outbounds[0]?.from.city?.name || group.from.name,
        to: outbounds[0]?.to.code || group.to.code,
        toCity: outbounds[0]?.to.city?.name || group.to.name,
        legs: outbounds.map(mapFlightOption),
      },
      inbound: {
        from: inbounds[0]?.from.code || group.to.code,
        fromCity: inbounds[0]?.from.city?.name || group.to.name,
        to: inbounds[0]?.to.code || group.from.code,
        toCity: inbounds[0]?.to.city?.name || group.from.name,
        legs: inbounds.map(mapFlightOption),
      },
      price: cheapestFare.totalPrice / 100,
      fareType: cheapestFare.family,
      fareNote: `Tarifa ${cheapestFare.family} - ${cheapestFare.ciaManaging.name}`,
      isSelected: i === 0,
    };
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FlightData = ReturnType<typeof mapQuoteToFlights>[number];

const FlightResults = () => {
  const { state } = useLocation();
  const [activeFilterTab, setActiveFilterTab] = useState("empresa");
  const [flights, setFlights] = useState<FlightData[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalFlights, setTotalFlights] = useState(0);

  const origin = state?.origin || "";
  const destination = state?.destination || "";

  const extractCode = (value: string) => {
    const match = value.match(/\(([A-Z]{3})\)/);
    return match ? match[1] : value;
  };

  useEffect(() => {
    if (!state?.departureDate || !state?.leisureEnd) return;

    const from = extractCode(origin);
    const to = extractCode(destination);
    const departure = format(new Date(state.departureDate), "yyyy-MM-dd");
    const returnDate = format(new Date(state.leisureEnd), "yyyy-MM-dd");

    setLoading(true);
    createQuote(from, to, departure, returnDate)
      .then((data) => {
        const quoteData = data[0]?.response?.data || [];
        const total = data[0]?.response?.metadata?.pagination?.total || 0;
        setFlights(mapQuoteToFlights(quoteData));
        setTotalFlights(total);
      })
      .catch((err) => console.error("Erro ao criar cotação:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <CompactSearchBar origin={origin} destination={destination} />

      <div className="max-w-6xl mx-auto px-6 py-4">
        {/* Filter tabs */}
        <div className="flex items-center gap-4 mb-4">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilterTab(tab.id)}
              className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full transition-colors ${
                activeFilterTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <span className="text-xs text-muted-foreground ml-auto">
            ✈️ Vá com as milhas pela Azul
          </span>
        </div>

        {/* Count */}
        <p className="text-sm text-muted-foreground mb-4">
          <span className="font-semibold text-foreground">{totalFlights}</span> voos encontrados
        </p>

        <div className="grid grid-cols-[220px_1fr] gap-6">
          {/* Filters */}
          <FiltersPanel />

          {/* Results */}
          <div className="space-y-4">
            {loading ? (
              <p className="text-sm text-muted-foreground py-8 text-center">Buscando voos...</p>
            ) : flights.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">Nenhum voo encontrado.</p>
            ) : (
              flights.map((flight, i) => (
                <FlightCard key={i} index={i} {...flight} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightResults;