import { useState } from "react";
import { useNavigate } from "react-router-dom";
import mapHotelPlaceholder from "@/assets/map-hotel-placeholder.jpg";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Star,
  Wifi,
  Car,
  Trees,
  Baby,
  Building2,
  Mail,
  ShowerHead,
  Lock,
  Utensils,
  Droplets,
  Sun,
  Sparkles,
  Globe,
  Users,
  Archive,
  Clock,
  Camera,
  Accessibility,
  MapPin,
  Bed,
  User,
  Coffee,
  RotateCcw,
  X,
  Check,
} from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface RoomTariff {
  id: string;
  name: string;
  hasBreakfast: boolean;
  isRefundable: boolean;
  pricePerNight: number;
  highlighted?: boolean;
}

interface RoomType {
  id: string;
  name: string;
  guestsPerRoom: number;
  tariffs: RoomTariff[];
}

interface HotelDetailData {
  name: string;
  neighborhood: string;
  stars: number;
  rating: number;
  ratingCount: number;
  images: string[];
  nights: number;
  guests: number;
}

interface HotelDetailSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hotel: HotelDetailData | null;
}

const amenities = [
  { name: "Jardim", icon: Trees },
  { name: "Estacionamento coberto", icon: Car },
  { name: "Acessibilidade", icon: Accessibility },
  { name: "Berço", icon: Baby },
  { name: "Elevador", icon: Building2 },
  { name: "Correio", icon: Mail },
  { name: "Toalha", icon: ShowerHead },
  { name: "Cofre", icon: Lock },
  { name: "Estacionamento", icon: Car },
  { name: "Restaurante", icon: Utensils },
  { name: "Álcool em gel", icon: Droplets },
  { name: "Terraço", icon: Sun },
  { name: "Limpeza diária", icon: Sparkles },
  { name: "Verificar na web", icon: Globe },
  { name: "Sala de reuniões", icon: Users },
  { name: "Guarda-volumes", icon: Archive },
  { name: "Recepção 24h", icon: Clock },
  { name: "Wi-Fi", icon: Wifi },
  { name: "Câmera", icon: Camera },
];

const proximities = [
  { name: "Praia de Iracema", distance: "0,4 km" },
  { name: "Centro Dragão do Mar", distance: "0,8 km" },
  { name: "Mercado Central", distance: "1,2 km" },
  { name: "Ponte dos Ingleses", distance: "0,5 km" },
  { name: "Aeroporto de Fortaleza", distance: "12 km" },
  { name: "Beach Park", distance: "25 km" },
];

const mockRoomTypes: RoomType[] = [
  {
    id: "1",
    name: "Quarto Triplo Padrão Várias Camas",
    guestsPerRoom: 1,
    tariffs: [
      { id: "1a", name: "Econômico", hasBreakfast: false, isRefundable: false, pricePerNight: 76.33 },
      { id: "1b", name: "Apenas café", hasBreakfast: true, isRefundable: false, pricePerNight: 96.33 },
      { id: "1c", name: "Apenas reembolso", hasBreakfast: false, isRefundable: true, pricePerNight: 106.33 },
      { id: "1d", name: "Oferta completa", hasBreakfast: true, isRefundable: true, pricePerNight: 126.33, highlighted: true },
    ],
  },
  {
    id: "2",
    name: "Quarto Padrão 2 Camas de Solteiro",
    guestsPerRoom: 1,
    tariffs: [
      { id: "2a", name: "Econômico", hasBreakfast: false, isRefundable: false, pricePerNight: 82.50 },
      { id: "2b", name: "Apenas café", hasBreakfast: true, isRefundable: false, pricePerNight: 102.50 },
      { id: "2c", name: "Apenas reembolso", hasBreakfast: false, isRefundable: true, pricePerNight: 112.50 },
      { id: "2d", name: "Oferta completa", hasBreakfast: true, isRefundable: true, pricePerNight: 132.50, highlighted: true },
    ],
  },
];

const HotelDetailSheet = ({ open, onOpenChange, hotel }: HotelDetailSheetProps) => {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);
  const [favorite, setFavorite] = useState(false);
  const [selectedTariff, setSelectedTariff] = useState<string>("1d");
  const [breakfastFilter, setBreakfastFilter] = useState(false);
  const [refundableFilter, setRefundableFilter] = useState(false);

  if (!hotel) return null;

  const selectedTariffData = mockRoomTypes
    .flatMap((r) => r.tariffs)
    .find((t) => t.id === selectedTariff);

  const totalPrice = selectedTariffData ? selectedTariffData.pricePerNight * hotel.nights : 0;

  const selectedRoom = mockRoomTypes.find((r) =>
    r.tariffs.some((t) => t.id === selectedTariff)
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full max-w-[1100px] p-0 overflow-y-auto sm:max-w-[1100px] [&>button]:hidden"
      >
        <VisuallyHidden>
          <SheetTitle>Detalhes do Hotel</SheetTitle>
        </VisuallyHidden>

        {/* Close button */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 z-10 w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
        >
          <X size={16} className="text-foreground" />
        </button>

        <div className="flex h-full">
          {/* Column 1 — Hotel Details */}
          <div className="w-[380px] shrink-0 border-r border-border overflow-y-auto p-5">
            {/* Image carousel */}
            <div className="relative rounded-xl overflow-hidden h-[220px] mb-4">
              <img
                src={hotel.images[currentImage]}
                alt={hotel.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-foreground/70 text-primary-foreground text-xs font-bold px-2 py-1 rounded-lg">
                {hotel.rating.toFixed(1)}/10
              </div>
              <button
                onClick={() => setFavorite(!favorite)}
                className="absolute top-2 right-2 w-7 h-7 bg-card/80 rounded-full flex items-center justify-center"
              >
                <Heart size={14} className={favorite ? "fill-destructive text-destructive" : "text-muted-foreground"} />
              </button>
              {hotel.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImage((p) => (p === 0 ? hotel.images.length - 1 : p - 1))}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-card/80 rounded-full flex items-center justify-center"
                  >
                    <ChevronLeft size={12} />
                  </button>
                  <button
                    onClick={() => setCurrentImage((p) => (p === hotel.images.length - 1 ? 0 : p + 1))}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-card/80 rounded-full flex items-center justify-center"
                  >
                    <ChevronRight size={12} />
                  </button>
                </>
              )}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                {hotel.images.map((_, i) => (
                  <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === currentImage ? "bg-primary-foreground" : "bg-primary-foreground/40"}`} />
                ))}
              </div>
            </div>

            {/* Hotel name & stars */}
            <h3 className="text-base font-semibold text-foreground">{hotel.name}</h3>
            <div className="flex items-center gap-1 mt-1 mb-3">
              {Array.from({ length: hotel.stars }).map((_, i) => (
                <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
              ))}
              <span className="text-xs text-muted-foreground ml-1">{hotel.neighborhood}</span>
            </div>

            {/* Check-in / Check-out */}
            <div className="flex gap-4 mb-5">
              <div className="flex-1 bg-accent/50 rounded-lg p-2.5 text-center">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Check-in</p>
                <p className="text-sm font-semibold text-foreground">14:00h</p>
              </div>
              <div className="flex-1 bg-accent/50 rounded-lg p-2.5 text-center">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Check-out</p>
                <p className="text-sm font-semibold text-foreground">12:00h</p>
              </div>
            </div>

            {/* Amenities */}
            <h4 className="text-sm font-semibold text-foreground mb-3">Comodidades</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-5">
              {amenities.map((a) => {
                const Icon = a.icon;
                return (
                  <div key={a.name} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon size={14} className="shrink-0" />
                    <span>{a.name}</span>
                  </div>
                );
              })}
            </div>

            {/* Location */}
            <h4 className="text-sm font-semibold text-foreground mb-3">Localização</h4>
            <div className="rounded-xl h-[140px] overflow-hidden mb-2 border border-border">
              <img src={mapHotelPlaceholder} alt="Localização do hotel no mapa" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <p className="text-xs text-muted-foreground mb-5">
              Av. Historiador Raimundo Girão, 800 — Praia de Iracema, Fortaleza, CE
            </p>

            {/* Proximities */}
            <h4 className="text-sm font-semibold text-foreground mb-3">Proximidades</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {proximities.map((p) => (
                <div key={p.name} className="flex justify-between text-xs">
                  <span className="text-muted-foreground">{p.name}</span>
                  <span className="text-foreground font-medium">{p.distance}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2 — Room Selection */}
          <div className="flex-1 border-r border-border overflow-y-auto p-5">
            <h3 className="text-base font-semibold text-foreground mb-1">Escolha seu Quarto</h3>
            <p className="text-xs text-muted-foreground mb-4">1 quarto, {hotel.guests} hóspede{hotel.guests > 1 ? "s" : ""}</p>

            {/* Filters */}
            <div className="flex gap-2 mb-5">
              <button
                onClick={() => setBreakfastFilter(!breakfastFilter)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  breakfastFilter
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:border-primary/50"
                }`}
              >
                <Coffee size={12} className="inline mr-1" />
                Café da Manhã
              </button>
              <button
                onClick={() => setRefundableFilter(!refundableFilter)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  refundableFilter
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:border-primary/50"
                }`}
              >
                <RotateCcw size={12} className="inline mr-1" />
                Reembolsável
              </button>
            </div>

            {/* Room types */}
            {mockRoomTypes.map((room) => (
              <div key={room.id} className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-1">{room.name}</h4>
                <p className="text-xs text-muted-foreground mb-3">
                  Quarto 1 · {room.guestsPerRoom} hóspede{room.guestsPerRoom > 1 ? "s" : ""}
                </p>

                <div className="space-y-2">
                  {room.tariffs
                    .filter((t) => {
                      if (breakfastFilter && !t.hasBreakfast) return false;
                      if (refundableFilter && !t.isRefundable) return false;
                      return true;
                    })
                    .map((tariff) => {
                      const isSelected = selectedTariff === tariff.id;
                      return (
                        <button
                          key={tariff.id}
                          onClick={() => setSelectedTariff(tariff.id)}
                          className={`w-full text-left rounded-xl border p-3 transition-all ${
                            isSelected
                              ? "border-primary bg-accent/50 ring-1 ring-primary"
                              : tariff.highlighted
                              ? "border-primary/30 bg-accent/20"
                              : "border-border bg-card hover:border-primary/30"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-semibold text-foreground">{tariff.name}</span>
                            {isSelected && (
                              <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                                <Check size={12} className="text-primary-foreground" />
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            {tariff.hasBreakfast ? (
                              <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                                Café incluso
                              </span>
                            ) : (
                              <span className="text-[10px] font-medium text-muted-foreground bg-muted border border-border px-1.5 py-0.5 rounded-full">
                                Sem café
                              </span>
                            )}
                            {tariff.isRefundable ? (
                              <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                                Reembolsável
                              </span>
                            ) : (
                              <span className="text-[10px] font-medium text-muted-foreground bg-muted border border-border px-1.5 py-0.5 rounded-full">
                                Não reembolsável
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-bold text-primary">
                            R$ {tariff.pricePerNight.toFixed(2).replace(".", ",")}
                            <span className="text-[10px] font-normal text-muted-foreground ml-1">/noite por quarto</span>
                          </p>
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          {/* Column 3 — Booking Summary */}
          <div className="w-[280px] shrink-0 flex flex-col overflow-y-auto">
            <div className="p-5 flex-1">
              {/* Destination & dates */}
              <h3 className="text-base font-semibold text-foreground mb-3">Fortaleza</h3>
              <div className="flex items-center gap-3 mb-5">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Check-in</p>
                  <p className="text-sm font-semibold text-foreground">15/04</p>
                </div>
                <div className="flex-1 border-t border-dashed border-primary relative">
                  <div className="absolute -top-1.5 left-0 w-3 h-3 rounded-full bg-primary" />
                  <div className="absolute -top-1.5 right-0 w-3 h-3 rounded-full bg-primary" />
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Check-out</p>
                  <p className="text-sm font-semibold text-foreground">21/04</p>
                </div>
              </div>

              {/* Hotel name */}
              <p className="text-xs font-bold text-foreground uppercase tracking-wide mb-3">
                {hotel.name}
              </p>

              {/* Room info */}
              {selectedRoom && selectedTariffData && (
                <div className="bg-accent/30 rounded-xl p-3 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Bed size={14} className="text-primary" />
                    <span className="text-xs font-medium text-foreground">{selectedRoom.name}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <User size={14} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{selectedRoom.guestsPerRoom} hóspede</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {selectedTariffData.hasBreakfast && (
                      <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                        Café da manhã incluso
                      </span>
                    )}
                    {selectedTariffData.isRefundable && (
                      <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                        Reembolsável até 14/04
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Price breakdown */}
              <div className="border-t border-border pt-4">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-muted-foreground">{hotel.nights} diárias</span>
                  <span className="text-foreground font-medium">
                    R$ {totalPrice.toFixed(2).replace(".", ",")}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold mt-3 pt-3 border-t border-border">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">
                    R$ {totalPrice.toFixed(2).replace(".", ",")}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer button */}
            <div className="p-5 border-t border-border">
              <Button className="w-full rounded-full font-semibold" onClick={() => { onOpenChange(false); navigate("/hotel/confirmacao"); }}>
                Prosseguir
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default HotelDetailSheet;
