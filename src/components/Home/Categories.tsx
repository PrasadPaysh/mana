import CategoryCard from "./CategoryCard";

const Categories = () => {
  const categories = [
    {
      title: "Girls Dresses",
      description: "Beautiful handcrafted dresses with traditional motifs",
      image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80",
      link: "/collections/girls-dresses",
    },
    {
      title: "Boys Shirts",
      description: "Elegant shirts featuring authentic Kalamkari designs",
      image: "https://images.unsplash.com/photo-1519631128182-433895475ffe?w=800&q=80",
      link: "/collections/boys-shirts",
    },
    {
      title: "Girls Shirts",
      description: "Stylish tops with intricate hand-painted patterns",
      image: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800&q=80",
      link: "/collections/girls-shirts",
    },
    {
      title: "Boys Traditional Wear",
      description: "Traditional kurtas with classic Kalamkari art",
      image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=800&q=80",
      link: "/collections/boys-dresses",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Shop by Category
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collection of handcrafted Kalamkari clothing for children
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.title} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
