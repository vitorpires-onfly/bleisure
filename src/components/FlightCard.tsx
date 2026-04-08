import { Plane, Luggage, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FlightLeg {
  airlineCode: string;
  airlineName: string;
  airlineColor: string;
  flightNumber: string;
  departureTime: string;
  departureCode: string;
  arrivalTime: string;
  arrivalCode: string;
  duration: string;
  stops: number;
  stopLabel?: string;
}

interface FlightCardProps {
  outbound: {
    from: string;
    fromCity: string;
    to: string;
    toCity: string;
    legs: FlightLeg[];
  };
  inbound: {
    from: string;
    fromCity: string;
    to: string;
    toCity: string;
    legs: FlightLeg[];
  };
  price: number;
  fareType: string;
  fareNote: string;
  isSelected?: boolean;
  index: number;
}

const FlightLegRow = ({ leg }: { leg: FlightLeg }) => (
  <div className="flex items-center gap-3 py-2">
    {/* Airline */}
    <div className="flex items-center gap-2 w-[100px] shrink-0">
      <div
        className={`w-6 h-6 rounded text-xs font-bold text-primary-foreground flex items-center justify-center ${leg.airlineColor}`}
      >
        {leg.airlineCode[0]}
      </div>
      <div>
        <p className="text-xs text-foreground leading-tight">{leg.airlineName}</p>
        <p className="text-[10px] text-muted-foreground">{leg.flightNumber}</p>
      </div>
    </div>

    {/* Departure */}
    <div className="text-center w-[60px] shrink-0">
      <p className="text-sm font-semibold text-foreground">{leg.departureTime}</p>
      <p className="text-[10px] text-muted-foreground">{leg.departureCode}</p>
    </div>

    {/* Flight line */}
    <div className="flex-1 flex flex-col items-center px-2">
      <div className="relative w-full flex items-center">
        <div className="w-full h-px bg-border" />
        <Plane size={12} className="text-muted-foreground absolute left-1/2 -translate-x-1/2 bg-card" />
      </div>
      <p className="text-[10px] text-muted-foreground mt-0.5">
        {leg.stops === 0 ? "Direto" : leg.stopLabel || `${leg.stops} parada`}
      </p>
    </div>

    {/* Arrival */}
    <div className="text-center w-[60px] shrink-0">
      <p className="text-sm font-semibold text-foreground">{leg.arrivalTime}</p>
      <p className="text-[10px] text-muted-foreground">{leg.arrivalCode}</p>
    </div>

    {/* Duration */}
    <div className="text-right w-[60px] shrink-0">
      <p className="text-xs text-muted-foreground">{leg.duration}</p>
    </div>

    {/* Baggage icons */}
    <div className="flex gap-1 w-[50px] shrink-0 justify-end">
      <Luggage size={14} className="text-primary" />
      <Briefcase size={14} className="text-primary" />
    </div>
  </div>
);

const SegmentHeader = ({
  from,
  fromCity,
  to,
  toCity,
  direction,
}: {
  from: string;
  fromCity: string;
  to: string;
  toCity: string;
  direction: "ida" | "volta";
}) => (
  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-t-lg flex items-center gap-3">
    <div className="flex items-center gap-1 text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded">
      <Plane size={12} className={direction === "volta" ? "rotate-180" : ""} />
      {direction === "ida" ? "Ida" : "Volta"}
    </div>
    <div className="flex items-center gap-2 text-sm">
      <div>
        <span className="font-semibold">{from}</span>
        <span className="text-primary-foreground/70 text-xs ml-1">{fromCity}</span>
      </div>
      <span>→</span>
      <div>
        <span className="font-semibold">{to}</span>
        <span className="text-primary-foreground/70 text-xs ml-1">{toCity}</span>
      </div>
    </div>
  </div>
);

const FlightCard = ({ outbound, inbound, price, fareType, fareNote, isSelected, index }: FlightCardProps) => (
  <div className={`border rounded-xl overflow-hidden bg-white ${isSelected ? "border-primary shadow-md" : "border-border"}`}>
    <div className="flex">
      {/* Flight details */}
      <div className="flex-1">
        {/* Outbound */}
        <SegmentHeader
          from={outbound.from}
          fromCity={outbound.fromCity}
          to={outbound.to}
          toCity={outbound.toCity}
          direction="ida"
        />
        <div className="px-4 py-1">
          {outbound.legs.map((leg, i) => (
            <FlightLegRow key={i} leg={leg} />
          ))}
        </div>

        {/* Inbound */}
        <SegmentHeader
          from={inbound.from}
          fromCity={inbound.fromCity}
          to={inbound.to}
          toCity={inbound.toCity}
          direction="volta"
        />
        <div className="px-4 py-1">
          {inbound.legs.map((leg, i) => (
            <FlightLegRow key={i} leg={leg} />
          ))}
        </div>

        {/* Fare note */}
        <div className="px-4 py-2 border-t border-border">
          <p className="text-[10px] text-muted-foreground flex items-center gap-1">
            <Plane size={10} className="text-primary" />
            <span className="font-medium">Tarifa mais: {fareType}</span> - {fareNote}
          </p>
        </div>
      </div>

      {/* Price panel */}
      <div className="w-[200px] border-l border-border p-4 flex flex-col items-end justify-center gap-2 bg-white">
        <div className="flex items-center gap-1">
          <span className="text-lg font-bold text-primary">R$ {price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
          <span className="text-[10px] text-muted-foreground">/valor por<br />passageiro</span>
        </div>
        <p className="text-[10px] text-muted-foreground text-right">
          acima do passageiro<br />
          Custo: R$ {(price * 0.95).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
        </p>
        <Button className="w-full rounded-lg text-sm font-semibold">
          Selecionar
        </Button>
      </div>
    </div>
  </div>
);

export default FlightCard;
