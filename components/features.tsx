import { Truck, Leaf, Heart, RotateCcw } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $100",
  },
  {
    icon: Leaf,
    title: "Sustainably Made",
    description: "Eco-friendly materials",
  },
  {
    icon: Heart,
    title: "Handcrafted",
    description: "Made with care",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day return policy",
  },
];

export function Features() {
  return (
    <section className="py-12 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <feature.icon className="h-6 w-6 mx-auto text-muted-foreground" />
              <h3 className="mt-3 text-sm font-medium text-foreground">
                {feature.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
