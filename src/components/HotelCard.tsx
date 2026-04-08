import { Heart, ChevronLeft, ChevronRight, Star, Wifi, Car, Wind, Waves, Coffee, Utensils, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface HotelCardProps {
  name: string;
  neighborhood: string;
  stars: number;
  rating: number;
  ratingCount: number;
  images: string[];
  amenities: string[];
  isRefundable?: boolean;
  hasBreakfast?: boolean;
  discountPercent?: number;
  originalPrice: number;
  currentPrice: number;
  nights: number;
  guests: number;
  isFavorite?: boolean;
  onDetailsClick?: () => void;
}

const amenityIcons: Record<string, React.ElementType> = {
  "Wi-Fi": Wifi,
  "Estacionamento": Car,
  "Ar-condicionado": Wind,
  "Piscina": Waves,
  "Café": Coffee,
  "Restaurante": Utensils,
  "Academia": Dumbbell,
};

const HotelCard = ({
  name,
  neighborhood,
  stars,
  rating,
  ratingCount,
  images,
  amenities,
  isRefundable = false,
  hasBreakfast = false,
  discountPercent,
  originalPrice,
  currentPrice,
  nights,
  guests,
  isFavorite = false,
  onDetailsClick,
}: HotelCardProps) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [favorite, setFavorite] = useState(isFavorite);

  const pricePerNight = currentPrice / nights;

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden flex">
      {/* Image section */}
      <div className="relative w-[240px] shrink-0 h-[220px]">
        <img
          src={images[currentImage]}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Rating badge */}
        <div className="absolute top-2 left-2 bg-foreground/70 text-primary-foreground text-xs font-bold px-2 py-1 rounded-lg">
          {rating.toFixed(1)}/10
        </div>

        {/* Favorite button */}
        <button
          onClick={() => setFavorite(!favorite)}
          className="absolute top-2 right-2 w-7 h-7 bg-card/80 rounded-full flex items-center justify-center hover:bg-card transition-colors"
        >
          <Heart
            size={14}
            className={favorite ? "fill-destructive text-destructive" : "text-muted-foreground"}
          />
        </button>

        {/* Image navigation */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-card/80 rounded-full flex items-center justify-center hover:bg-card"
            >
              <ChevronLeft size={12} />
            </button>
            <button
              onClick={() => setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-card/80 rounded-full flex items-center justify-center hover:bg-card"
            >
              <ChevronRight size={12} />
            </button>
          </>
        )}

        {/* Image dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${i === currentImage ? "bg-primary-foreground" : "bg-primary-foreground/40"}`}
            />
          ))}
        </div>
      </div>

      {/* Content section */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          {/* Name and stars */}
          <div className="flex items-start justify-between mb-1">
            <div>
              <h3 className="text-sm font-semibold text-foreground">{name}</h3>
              <p className="text-xs text-muted-foreground">{neighborhood}</p>
            </div>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: stars }).map((_, i) => (
                <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>

          {/* Rating text */}
          <p className="text-xs text-muted-foreground mb-2">
            {ratingCount} avaliações
          </p>

          {/* Amenities */}
          <div className="flex items-center gap-3 mb-3">
            {amenities.slice(0, 5).map((amenity) => {
              const Icon = amenityIcons[amenity];
              return Icon ? (
                <div key={amenity} className="flex items-center gap-1 text-muted-foreground" title={amenity}>
                  <Icon size={14} />
                </div>
              ) : null;
            })}
          </div>

          {/* Tags */}
          <div className="flex items-center gap-2">
            {isRefundable && (
              <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                Reembolsável
              </span>
            )}
            {hasBreakfast && (
              <span className="text-[10px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                Café da Manhã
              </span>
            )}
          </div>
        </div>

        {/* Price section */}
        <div className="flex items-end justify-between mt-3">
          <div>
            <p className="text-xs text-muted-foreground">
              {nights} noites, {guests} hóspede{guests > 1 ? "s" : ""}
            </p>
            <p className="text-[10px] text-muted-foreground">
              R$ {pricePerNight.toFixed(2).replace(".", ",")}/noite
            </p>
          </div>

          <div className="text-right">
            {discountPercent && (
              <span className="text-[10px] font-bold text-primary-foreground bg-primary px-1.5 py-0.5 rounded mr-1">
                {discountPercent}% OFF
              </span>
            )}
            {discountPercent && (
              <span className="text-xs text-muted-foreground line-through mr-1">
                R$ {originalPrice.toFixed(2).replace(".", ",")}
              </span>
            )}
            <p className="text-lg font-bold text-emerald-600">
              R$ {currentPrice.toFixed(2).replace(".", ",")}
            </p>
            <Button size="sm" className="rounded-full text-xs font-semibold mt-1 px-5" onClick={onDetailsClick}>
              Mais detalhes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
