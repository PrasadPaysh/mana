import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { getProductById } from "@/data/products";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id || "");

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
            <Button onClick={() => navigate("/collections")}>
              Back to Collections
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = (goToCart: boolean = false) => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }

    // Get existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    
    // Check if item already exists in cart
    const existingItemIndex = existingCart.findIndex(
      (item: any) => 
        item.id === product.id && 
        item.size === selectedSize
    );

    if (existingItemIndex > -1) {
      // Update quantity if item exists
      existingCart[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      existingCart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        quantity: quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success("Added to cart!");

    if (goToCart) {
      navigate("/cart");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <div className="space-y-4 animate-fade-in">
            <div className="aspect-[3/4] overflow-hidden rounded-lg border group perspective-1000">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:rotate-1"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="transform transition-all duration-300 hover:translate-x-2">
              <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {product.name}
              </h1>
              {!product.inStock && (
                <Badge variant="destructive" className="mb-4 animate-pulse">
                  Out of Stock
                </Badge>
              )}
              <p className="text-3xl font-bold text-primary animate-scale-in">
                ₹{product.price}
              </p>
            </div>

            <div className="prose prose-sm transform transition-all duration-300">
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Size Selection */}
            <div className="transform transition-all duration-300 hover:scale-105">
              <label className="block text-sm font-medium mb-3">
                Select Size
              </label>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size, index) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    onClick={() => setSelectedSize(size)}
                    disabled={!product.inStock}
                    className="min-w-[60px] transform transition-all duration-300 hover:scale-110 hover:shadow-lg animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="transform transition-all duration-300 hover:scale-105">
              <label className="block text-sm font-medium mb-3">Quantity</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={!product.inStock}
                  className="transform transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium text-lg">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={!product.inStock}
                  className="transform transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  +
                </Button>
              </div>
            </div>

            {/* Add to Cart / Checkout */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                size="lg"
                className="w-full sm:flex-1 transform transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
                onClick={() => handleAddToCart(false)}
                disabled={!product.inStock}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:flex-1 transform transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 hover:bg-primary hover:text-primary-foreground"
                onClick={() => handleAddToCart(true)}
                disabled={!product.inStock}
              >
                Buy Now / Checkout
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
