export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  sizes: string[];
  inStock: boolean;
}

export const products: Product[] = [
  // Girls Dresses
  {
    id: "gd001",
    name: "Floral Paradise Girls Dress",
    description: "Exquisite hand-painted Kalamkari dress featuring traditional floral motifs in vibrant colors. Made with premium cotton for comfort.",
    price: 1299,
    category: "girls-dresses",
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: "gd002",
    name: "Peacock Elegance Dress",
    description: "Beautiful peacock motif Kalamkari dress with intricate hand-painted designs. Perfect for special occasions.",
    price: 1499,
    category: "girls-dresses",
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Blue", "Purple", "Green"],
    inStock: true,
  },
  {
    id: "gd003",
    name: "Traditional Kalamkari Frock",
    description: "Classic Kalamkari frock with authentic hand-painted patterns. Soft cotton fabric ideal for all-day wear.",
    price: 1199,
    category: "girls-dresses",
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["Maroon", "Mustard", "Brown"],
    inStock: true,
  },
  {
    id: "gd004",
    name: "Butterfly Garden Dress",
    description: "Delightful dress featuring hand-painted butterflies and flowers. Comfortable and stylish for everyday wear.",
    price: 1399,
    category: "girls-dresses",
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Pink", "Yellow", "White"],
    inStock: true,
  },
  {
    id: "gd005",
    name: "Royal Blue Kalamkari Dress",
    description: "Stunning royal blue dress with golden Kalamkari motifs. Premium quality fabric with detailed hand painting.",
    price: 1599,
    category: "girls-dresses",
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80",
    ],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Blue"],
    inStock: true,
  },
  {
    id: "gd006",
    name: "Summer Bloom Dress",
    description: "Light and airy summer dress with colorful floral Kalamkari prints. Perfect for warm weather.",
    price: 1249,
    category: "girls-dresses",
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["Orange", "Pink", "Yellow"],
    inStock: true,
  },

  // Boys Shirts
  {
    id: "bs001",
    name: "Traditional Kalamkari Kurta",
    description: "Elegant boys kurta with authentic Kalamkari hand-painted designs. Perfect for festivals and special occasions.",
    price: 999,
    category: "boys-shirts",
    images: [
      "https://images.unsplash.com/photo-1519631128182-433895475ffe?w=800&q=80",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["White", "Cream", "Light Blue"],
    inStock: true,
  },
  {
    id: "bs002",
    name: "Peacock Print Shirt",
    description: "Stylish shirt featuring majestic peacock motifs in traditional Kalamkari style.",
    price: 899,
    category: "boys-shirts",
    images: [
      "https://images.unsplash.com/photo-1519631128182-433895475ffe?w=800&q=80",
    ],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Blue", "Green"],
    inStock: true,
  },
  {
    id: "bs003",
    name: "Ethnic Block Print Shirt",
    description: "Contemporary shirt with traditional Kalamkari block prints. Comfortable cotton fabric.",
    price: 799,
    category: "boys-shirts",
    images: [
      "https://images.unsplash.com/photo-1519631128182-433895475ffe?w=800&q=80",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["Maroon", "Navy", "Black"],
    inStock: true,
  },

  // Girls Shirts
  {
    id: "gs001",
    name: "Floral Cotton Shirt",
    description: "Comfortable cotton shirt with delicate floral Kalamkari patterns. Perfect for everyday wear.",
    price: 749,
    category: "girls-shirts",
    images: [
      "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800&q=80",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Pink", "Blue", "Yellow"],
    inStock: true,
  },
  {
    id: "gs002",
    name: "Designer Kalamkari Top",
    description: "Trendy top featuring modern interpretation of classic Kalamkari designs.",
    price: 849,
    category: "girls-shirts",
    images: [
      "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800&q=80",
    ],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["White", "Peach", "Mint Green"],
    inStock: true,
  },
  {
    id: "gs003",
    name: "Traditional Printed Tunic",
    description: "Beautiful tunic with hand-painted Kalamkari motifs. Stylish and comfortable.",
    price: 899,
    category: "girls-shirts",
    images: [
      "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800&q=80",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["Red", "Purple", "Green"],
    inStock: true,
  },

  // Boys Traditional Wear
  {
    id: "btw001",
    name: "Festival Special Kurta Set",
    description: "Complete kurta pajama set with exquisite Kalamkari work. Perfect for weddings and festivals.",
    price: 1799,
    category: "boys-dresses",
    images: [
      "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=800&q=80",
    ],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"],
    colors: ["Cream", "Gold", "Maroon"],
    inStock: true,
  },
  {
    id: "btw002",
    name: "Royal Silk Kurta",
    description: "Premium silk kurta with intricate hand-painted Kalamkari designs. Luxurious and elegant.",
    price: 2199,
    category: "boys-dresses",
    images: [
      "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=800&q=80",
    ],
    sizes: ["6-7Y", "8-9Y", "10-11Y", "12-13Y"],
    colors: ["Royal Blue", "Maroon", "Green"],
    inStock: true,
  },
  {
    id: "btw003",
    name: "Classic Cotton Kurta",
    description: "Traditional cotton kurta with subtle Kalamkari prints. Comfortable for all occasions.",
    price: 1299,
    category: "boys-dresses",
    images: [
      "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=800&q=80",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["White", "Beige", "Light Green"],
    inStock: true,
  },
];

export const getProductsByCategory = (category: string) => {
  return products.filter((product) => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find((product) => product.id === id);
};

export const getFeaturedProducts = (limit: number = 4) => {
  return products.slice(0, limit);
};
