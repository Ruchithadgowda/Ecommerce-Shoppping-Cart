import ProductCard from "./ProductCard";
import productHeadphones from "@/assets/product-headphones.jpg";
import productWatch from "@/assets/product-watch.jpg";
import productSunglasses from "@/assets/product-sunglasses.jpg";

// Sample product data
const products = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    price: 299.99,
    originalPrice: 399.99,
    image: productHeadphones,
    rating: 4.8,
    reviews: 324,
    isOnSale: true,
    stockStatus: "in-stock" as const,
  },
  {
    id: "2",
    name: "Luxury Minimalist Watch",
    price: 899.99,
    image: productWatch,
    rating: 4.9,
    reviews: 156,
    isOnSale: false,
    stockStatus: "in-stock" as const,
  },
  {
    id: "3",
    name: "Designer Aviator Sunglasses",
    price: 199.99,
    originalPrice: 249.99,
    image: productSunglasses,
    rating: 4.7,
    reviews: 89,
    isOnSale: true,
    stockStatus: "low-stock" as const,
  },
  {
    id: "4",
    name: "Premium Wireless Headphones Pro",
    price: 399.99,
    image: productHeadphones,
    rating: 4.9,
    reviews: 567,
    isOnSale: false,
    stockStatus: "in-stock" as const,
  },
  {
    id: "5",
    name: "Smart Fitness Watch",
    price: 499.99,
    originalPrice: 599.99,
    image: productWatch,
    rating: 4.6,
    reviews: 234,
    isOnSale: true,
    stockStatus: "in-stock" as const,
  },
  {
    id: "6",
    name: "Classic Round Sunglasses",
    price: 149.99,
    image: productSunglasses,
    rating: 4.5,
    reviews: 112,
    isOnSale: false,
    stockStatus: "out-of-stock" as const,
  },
];

const ProductGrid = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of premium products, carefully curated for quality and style.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center px-8 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary-glow transition-colors font-semibold">
            Load More Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;