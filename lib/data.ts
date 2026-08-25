export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  featured?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Dishes",
    slug: "dishes",
    image: "/images/category-dishes.jpg",
    description: "Handcrafted ceramic dishes for your table"
  },
  {
    id: "2",
    name: "Trays",
    slug: "trays",
    image: "/images/category-trays.jpg",
    description: "Elegant serving trays and decorative pieces"
  },
  {
    id: "3",
    name: "Candles",
    slug: "candles",
    image: "/images/category-candles.jpg",
    description: "Artisan candles with natural fragrances"
  },
  {
    id: "4",
    name: "Vases",
    slug: "vases",
    image: "/images/category-vases.jpg",
    description: "Unique vases to showcase your blooms"
  },
  {
    id: "5",
    name: "Decor",
    slug: "decor",
    image: "/images/category-decor.jpg",
    description: "Curated home accessories"
  }
];

export const products: Product[] = [
  {
    id: "1",
    name: "Ceramic Speckled Bowl",
    price: 48,
    image: "/images/product-bowl.jpg",
    category: "dishes",
    description: "Hand-thrown ceramic bowl with natural speckled glaze",
    featured: true,
    bestSeller: true
  },
  {
    id: "2",
    name: "Terracotta Serving Tray",
    price: 65,
    image: "/images/product-tray.jpg",
    category: "trays",
    description: "Rustic terracotta tray perfect for entertaining",
    featured: true
  },
  {
    id: "3",
    name: "Amber Soy Candle",
    price: 32,
    image: "/images/product-candle.jpg",
    category: "candles",
    description: "Hand-poured soy candle with warm amber notes",
    featured: true,
    newArrival: true
  },
  {
    id: "4",
    name: "Ribbed Ceramic Vase",
    price: 78,
    image: "/images/product-vase.jpg",
    category: "vases",
    description: "Sculptural vase with organic ribbed texture",
    featured: true
  },
  {
    id: "5",
    name: "Linen Table Runner",
    price: 45,
    originalPrice: 58,
    image: "/images/product-runner.jpg",
    category: "decor",
    description: "Natural linen runner in soft cream",
    newArrival: true
  },
  {
    id: "6",
    name: "Stoneware Dinner Plate",
    price: 38,
    image: "/images/product-plate.jpg",
    category: "dishes",
    description: "Minimalist dinner plate with reactive glaze",
    bestSeller: true
  },
  {
    id: "7",
    name: "Brass Candle Holder",
    price: 42,
    image: "/images/product-holder.jpg",
    category: "decor",
    description: "Solid brass holder with aged patina",
    featured: true
  },
  {
    id: "8",
    name: "Cedar Wood Tray",
    price: 85,
    image: "/images/product-wood-tray.jpg",
    category: "trays",
    description: "Live-edge cedar tray with natural grain",
    newArrival: true
  }
];

export const testimonials = [
  {
    id: "1",
    name: "Sarah M.",
    location: "Portland, OR",
    text: "The craftsmanship is exceptional. Each piece feels like a work of art.",
    rating: 5
  },
  {
    id: "2",
    name: "James L.",
    location: "Austin, TX",
    text: "Finally found home decor that feels authentic and unique.",
    rating: 5
  },
  {
    id: "3",
    name: "Emily R.",
    location: "Brooklyn, NY",
    text: "These pieces have transformed my space completely.",
    rating: 5
  }
];
