import { supabase, parseImageUrls } from "./supabase";
import { Product, ProductCategory } from "@/types";

interface DBProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  featured: boolean;
  customizable: boolean;
  in_stock: boolean;
  created_at: string;
  updated_at: string;
}

function mapDBProduct(row: DBProduct): Product {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: row.price,
    category: row.category as ProductCategory,
    images: parseImageUrls(row.image_url),
    featured: row.featured,
    customizable: row.customizable,
    inStock: row.in_stock,
  };
}

export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data as DBProduct[]).map(mapDBProduct);
}

export async function fetchFeaturedProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data as DBProduct[]).map(mapDBProduct);
}

export async function createProduct(
  product: Omit<Product, "id" | "images"> & { image_url: string }
): Promise<Product> {
  const { data, error } = await supabase
    .from("products")
    .insert({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image_url: product.image_url,
      featured: product.featured,
      customizable: product.customizable,
      in_stock: product.inStock,
    })
    .select()
    .single();

  if (error) throw error;
  return mapDBProduct(data as DBProduct);
}

export async function updateProduct(
  id: string,
  product: Partial<Omit<Product, "id" | "images">> & { image_url?: string }
): Promise<Product> {
  const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (product.name !== undefined) updates.name = product.name;
  if (product.description !== undefined) updates.description = product.description;
  if (product.price !== undefined) updates.price = product.price;
  if (product.category !== undefined) updates.category = product.category;
  if (product.image_url !== undefined) updates.image_url = product.image_url;
  if (product.featured !== undefined) updates.featured = product.featured;
  if (product.customizable !== undefined) updates.customizable = product.customizable;
  if (product.inStock !== undefined) updates.in_stock = product.inStock;

  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return mapDBProduct(data as DBProduct);
}

export async function deleteProduct(id: string): Promise<void> {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}
