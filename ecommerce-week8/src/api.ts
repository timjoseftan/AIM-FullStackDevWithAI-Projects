import type { Product } from "./types";

const PRODUCTS_URL = "https://fakestoreapi.com/products";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) throw new Error("Could not load products. Please try again.");
  return (await response.json()) as Product[];
}

export async function getProduct(id: string): Promise<Product> {
  const response = await fetch(`${PRODUCTS_URL}/${id}`);
  if (!response.ok) throw new Error("Could not load this product.");
  return (await response.json()) as Product;
}
