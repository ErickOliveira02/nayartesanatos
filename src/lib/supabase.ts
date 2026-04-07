import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export function getImageUrl(path: string): string {
  if (!path || path.startsWith("/") || path.startsWith("http"))
    return path || "/images/placeholder-product.svg";
  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  return data.publicUrl;
}

export function parseImageUrls(raw: string): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.filter(Boolean).map(getImageUrl);
  } catch {
    // not JSON, treat as single path
  }
  return [getImageUrl(raw)];
}

export async function uploadProductImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(fileName, file, { cacheControl: "3600", upsert: false });

  if (error) throw error;
  return fileName;
}

export async function deleteProductImage(path: string): Promise<void> {
  if (!path || path.startsWith("/") || path.startsWith("http")) return;
  await supabase.storage.from("product-images").remove([path]);
}
