import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { toast } from "sonner";

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

const Cart = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      try {
        setItems(JSON.parse(stored));
      } catch (error) {
        console.error("Failed to parse cart from localStorage", error);
        setItems([]);
      }
    }
  }, []);

  const updateCart = (updatedItems: CartItem[]) => {
    setItems(updatedItems);
    localStorage.setItem("cart", JSON.stringify(updatedItems));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleRemove = (index: number) => {
    const updated = items.filter((_, i) => i !== index);
    updateCart(updated);
  };

  const handleQuantityChange = (index: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    const updated = items.map((item, i) =>
      i === index ? { ...item, quantity: newQuantity } : item
    );
    updateCart(updated);
  };

  const handleClearCart = () => {
    updateCart([]);
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    navigate("/checkout");
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-4">Your cart is empty</p>
            <Button asChild>
              <Link to="/collections">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[2fr,1fr] gap-8">
            {/* Cart Items */}
            <div className="space-y-4">
              {items.map((item, index) => (
                <Card key={`${item.id}-${index}`}>
                  <CardContent className="flex gap-4 py-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-md object-cover border"
                    />
                    <div className="flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <h2 className="font-semibold text-lg">{item.name}</h2>
                        <p className="text-sm text-muted-foreground">
                          Size: {item.size} · Color: {item.color}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleQuantityChange(index, item.quantity - 1)}
                          >
                            -
                          </Button>
                          <span className="w-10 text-center font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleQuantityChange(index, item.quantity + 1)}
                          >
                            +
                          </Button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-semibold text-lg text-primary">
                            ₹{item.price * item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            className="text-destructive"
                            onClick={() => handleRemove(index)}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Summary */}
            <Card className="h-fit">
              <CardContent className="py-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-xl font-bold">₹{subtotal}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Taxes and shipping will be calculated at checkout. This is a demo checkout flow.
                </p>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button className="w-full" onClick={handleCheckout}>
                  Proceed to Checkout
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleClearCart}
                >
                  Clear Cart
                </Button>
                <Button variant="ghost" asChild className="w-full">
                  <Link to="/collections">Continue Shopping</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
