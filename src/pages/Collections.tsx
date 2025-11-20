import { useParams } from "react-router-dom";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import ProductCard from "@/components/Products/ProductCard";
import { getProductsByCategory, products } from "@/data/products";

const Collections = () => {
  const { category } = useParams();
  
  const displayProducts = category 
    ? getProductsByCategory(category) 
    : products;

  const categoryTitles: Record<string, string> = {
    "girls-dresses": "Girls Dresses",
    "boys-shirts": "Boys Shirts",
    "girls-shirts": "Girls Shirts",
    "boys-dresses": "Boys Traditional Wear",
  };

  const title = category ? categoryTitles[category] || "Collection" : "All Collections";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{title}</h1>
          <p className="text-muted-foreground text-lg">
            Discover our beautiful collection of handcrafted Kalamkari clothing
          </p>
        </div>

        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No products found in this collection.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Collections;
