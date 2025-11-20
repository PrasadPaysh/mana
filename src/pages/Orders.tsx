import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";

const Orders = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-8">My Orders</h1>
        <div className="text-center py-16">
          <p className="text-muted-foreground">Please sign in to view your orders</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Orders;
