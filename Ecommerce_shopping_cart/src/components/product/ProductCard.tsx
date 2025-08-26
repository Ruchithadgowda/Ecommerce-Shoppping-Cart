import { useState } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  isOnSale?: boolean;
  stockStatus: "in-stock" | "low-stock" | "out-of-stock";
}

const ProductCard = ({ 
  id, 
  name, 
  price, 
  originalPrice, 
  image, 
  rating, 
  reviews, 
  isOnSale = false,
  stockStatus 
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsLoading(false);
  };

  const getStockBadge = () => {
    switch (stockStatus) {
      case "low-stock":
        return <Badge variant="outline" className="text-warning">Low Stock</Badge>;
      case "out-of-stock":
        return <Badge variant="destructive">Out of Stock</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className="group relative overflow-hidden bg-product-card hover:bg-product-card-hover hover:shadow-product-hover transition-all duration-300 border-0 shadow-product">
      <div className="relative overflow-hidden">
        {/* Sale Badge */}
        {isOnSale && (
          <Badge className="absolute top-3 left-3 z-10 bg-sale text-white font-semibold">
            Sale
          </Badge>
        )}
        
        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 z-10 bg-background/80 backdrop-blur-sm hover:bg-background"
          onClick={() => setIsWishlisted(!isWishlisted)}
        >
          <Heart 
            className={`h-4 w-4 transition-colors ${
              isWishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground"
            }`} 
          />
        </Button>

        {/* Product Image */}
        <div className="aspect-square overflow-hidden">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Quick Add to Cart Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="p-4">
            <Button 
              variant="cart" 
              className="w-full" 
              onClick={handleAddToCart}
              disabled={stockStatus === "out-of-stock" || isLoading}
            >
              <ShoppingCart className="h-4 w-4" />
              {isLoading ? "Adding..." : "Add to Cart"}
            </Button>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        {/* Stock Status */}
        <div className="mb-2">
          {getStockBadge()}
        </div>

        {/* Product Name */}
        <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(rating) 
                    ? "fill-amber-400 text-amber-400" 
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            ({reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-foreground">
            ${price.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
          {isOnSale && originalPrice && (
            <Badge variant="outline" className="text-sale border-sale">
              {Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;