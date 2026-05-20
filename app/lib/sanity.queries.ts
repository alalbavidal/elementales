import { sanityClient } from "./sanity.client";

export type Product = {
  _id: string;
  name: string;
  slug: { current: string };
  price: number;
  available: boolean;
  description: string;
  images: { asset: { _ref: string } }[];
  video?: string;
};

export async function getAllProducts(): Promise<Product[]> {
  return sanityClient.fetch(`*[_type == "product"] | order(_createdAt desc)`);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return sanityClient.fetch(`*[_type == "product" && slug.current == $slug][0]`, { slug });
}
