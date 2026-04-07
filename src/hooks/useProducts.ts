"use client";

import { useState, useEffect } from "react";
import { Product } from "@/types";
import { fetchProducts, fetchFeaturedProducts } from "@/lib/products";
import { products as fallbackProducts, getFeaturedProducts as fallbackFeatured } from "@/data/products";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data.length > 0 ? data : fallbackProducts))
      .catch(() => setProducts(fallbackProducts))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading };
}

export function useFeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts()
      .then((data) => setProducts(data.length > 0 ? data : fallbackFeatured()))
      .catch(() => setProducts(fallbackFeatured()))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading };
}
