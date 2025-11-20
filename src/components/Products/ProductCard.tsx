import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Product } from "@/data/products";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();

  const handleQuickAdd = () => {
    if (!product.inStock) return;
    
    // Add first available size
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: product.sizes[0],
      quantity: 1,
    });
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success("Added to cart!");
  };

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 transform perspective-1000 animate-fade-in">
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-2 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {!product.inStock && (
          <Badge className="absolute top-3 right-3 animate-pulse" variant="destructive">
            Out of Stock
          </Badge>
        )}
      </div>
      <CardContent className="p-4 transform transition-all duration-300">
        <h3 className="font-semibold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors duration-300">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent transform group-hover:scale-110 transition-transform duration-300 inline-block">
            ₹{product.price}
          </span>
          <div className="flex gap-1.5">
            {product.sizes.slice(0, 4).map((size) => (
              <div
                key={size}
                className="w-7 h-7 rounded-md border-2 border-border flex items-center justify-center text-xs font-medium transform transition-all duration-300 hover:scale-110 hover:border-primary hover:shadow-md"
                title={size}
              >
                {size}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 gap-2">
        <Button 
          className="flex-1 transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95" 
          disabled={!product.inStock}
          onClick={handleQuickAdd}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
        <Button 
          variant="outline"
          onClick={() => navigate(`/product/${product.id}`)}
          className="transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 hover:bg-primary hover:text-primary-foreground"
        >
          View
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
