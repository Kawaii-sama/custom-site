export type GlowColor = "purple" | "mint" | "pink";

export class Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  url: string;
  tags: string[];
  glowColor: GlowColor;
}
