"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  Package,
  X,
  Save,
  Upload,
  Image as ImageIcon,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import { Product, CATEGORY_LABELS, ProductCategory } from "@/types";
import { formatCurrency, cn } from "@/lib/utils";
import { uploadProductImage, getImageUrl } from "@/lib/supabase";
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/products";

interface ProductForm {
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  featured: boolean;
  customizable: boolean;
  inStock: boolean;
}

const EMPTY_FORM: ProductForm = {
  name: "",
  description: "",
  price: 0,
  category: "decorativos",
  featured: false,
  customizable: false,
  inStock: true,
};

const MAX_IMAGES = 3;

export default function AdminProdutosPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("todos");
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<ProductForm>(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Suporte a 3 imagens
  const [imagePreviews, setImagePreviews] = useState<(string | null)[]>([null, null, null]);
  const [imageFiles, setImageFiles] = useState<(File | null)[]>([null, null, null]);
  const [existingPaths, setExistingPaths] = useState<string[]>([]);
  const fileInputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch {
      // fallback silencioso
    } finally {
      setLoading(false);
    }
  }

  const filtered = products.filter((p) => {
    const matchCategory = filter === "todos" || p.category === filter;
    const matchSearch =
      !search || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  function resetImages() {
    setImagePreviews([null, null, null]);
    setImageFiles([null, null, null]);
    setExistingPaths([]);
  }

  function openCreate() {
    setForm(EMPTY_FORM);
    resetImages();
    setCreating(true);
    setEditing(null);
  }

  function openEdit(product: Product) {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      featured: product.featured,
      customizable: product.customizable,
      inStock: product.inStock,
    });

    const previews: (string | null)[] = [null, null, null];
    const paths: string[] = [];
    product.images.forEach((img, i) => {
      if (i < MAX_IMAGES && img && !img.includes("placeholder")) {
        previews[i] = img;
        paths[i] = img;
      }
    });
    setImagePreviews(previews);
    setExistingPaths(paths);
    setImageFiles([null, null, null]);
    setEditing(product);
    setCreating(false);
  }

  function handleImageSelect(index: number, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const newFiles = [...imageFiles];
    newFiles[index] = file;
    setImageFiles(newFiles);

    const newPreviews = [...imagePreviews];
    newPreviews[index] = URL.createObjectURL(file);
    setImagePreviews(newPreviews);
  }

  function removeImage(index: number) {
    const newFiles = [...imageFiles];
    newFiles[index] = null;
    setImageFiles(newFiles);

    const newPreviews = [...imagePreviews];
    newPreviews[index] = null;
    setImagePreviews(newPreviews);

    const newPaths = [...existingPaths];
    newPaths[index] = "";
    setExistingPaths(newPaths);
  }

  async function handleSave() {
    if (!form.name.trim() || form.price <= 0) return;
    setSaving(true);

    try {
      const uploadedPaths: string[] = [];

      for (let i = 0; i < MAX_IMAGES; i++) {
        if (imageFiles[i]) {
          const path = await uploadProductImage(imageFiles[i]!);
          uploadedPaths.push(path);
        } else if (existingPaths[i]) {
          // Extrair o path do storage da URL completa
          const url = existingPaths[i];
          const storagePrefix = "/storage/v1/object/public/product-images/";
          const idx = url.indexOf(storagePrefix);
          if (idx !== -1) {
            uploadedPaths.push(url.substring(idx + storagePrefix.length));
          } else if (!url.startsWith("http") && !url.startsWith("/")) {
            uploadedPaths.push(url);
          }
        }
      }

      const imageUrlValue =
        uploadedPaths.length > 1
          ? JSON.stringify(uploadedPaths)
          : uploadedPaths[0] || "";

      if (creating) {
        const newProduct = await createProduct({ ...form, image_url: imageUrlValue });
        setProducts((prev) => [newProduct, ...prev]);
      } else if (editing) {
        const updated = await updateProduct(editing.id, {
          ...form,
          image_url: imageUrlValue,
        });
        setProducts((prev) =>
          prev.map((p) => (p.id === editing.id ? updated : p))
        );
      }
      closeForm();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      alert(`Erro ao salvar: ${msg}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Erro ao excluir produto.");
    }
    setDeleteConfirm(null);
  }

  function closeForm() {
    setEditing(null);
    setCreating(false);
    setForm(EMPTY_FORM);
    resetImages();
  }

  const showForm = creating || editing !== null;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-3xl text-gold font-semibold">
            Produtos
          </h1>
          <p className="text-bark/50 text-sm mt-1">
            {products.length} produtos cadastrados
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-dark text-forest font-medium rounded-xl transition-colors"
        >
          <Plus className="w-4 h-4" />
          Novo Produto
        </button>
      </motion.div>

      {/* Filters */}
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bark/40" />
          <input
            type="text"
            placeholder="Buscar produto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-warm-white border border-cream rounded-xl text-sm text-bark focus:outline-none focus:border-gold transition-all"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2.5 bg-warm-white border border-cream rounded-xl text-sm text-bark focus:outline-none focus:border-gold transition-all"
        >
          <option value="todos">Todas Categorias</option>
          {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* Product Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-forest/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeForm}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-warm-white rounded-2xl border border-cream shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-cream">
                <h2 className="font-display text-xl text-gold font-semibold">
                  {creating ? "Novo Produto" : "Editar Produto"}
                </h2>
                <button
                  onClick={closeForm}
                  className="p-2 rounded-full hover:bg-cream transition-colors"
                >
                  <X className="w-5 h-5 text-bark/60" />
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                {/* 3 Image uploads */}
                <div>
                  <label className="block text-sm font-medium text-bark/80 mb-2">
                    Imagens do Produto (até 3)
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[0, 1, 2].map((idx) => (
                      <div key={idx} className="relative">
                        <div
                          onClick={() => fileInputRefs[idx].current?.click()}
                          className="relative aspect-square rounded-xl border-2 border-dashed border-cream hover:border-gold/40 transition-colors cursor-pointer overflow-hidden bg-parchment flex items-center justify-center"
                        >
                          {imagePreviews[idx] ? (
                            <Image
                              src={imagePreviews[idx]!}
                              alt={`Imagem ${idx + 1}`}
                              fill
                              sizes="150px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="text-center p-2">
                              <Upload className="w-5 h-5 text-bark/30 mx-auto" />
                              <p className="text-[9px] text-bark/30 mt-1">
                                {idx === 0 ? "Principal" : `Foto ${idx + 1}`}
                              </p>
                            </div>
                          )}
                        </div>
                        {imagePreviews[idx] && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeImage(idx);
                            }}
                            className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-mushroom text-white rounded-full flex items-center justify-center text-xs hover:bg-mushroom-light z-10"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        <input
                          ref={fileInputRefs[idx]}
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) => handleImageSelect(idx, e)}
                          className="hidden"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-bark/30 mt-1.5">
                    JPG, PNG ou WebP (máx. 10MB cada)
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-bark/80 mb-1">
                    Nome *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nome do produto"
                    className="w-full px-4 py-2.5 bg-parchment border border-cream rounded-xl text-sm text-bark placeholder:text-bark/30 focus:outline-none focus:border-gold transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-bark/80 mb-1">
                    Descrição
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Descrição da peça..."
                    rows={3}
                    className="w-full px-4 py-2.5 bg-parchment border border-cream rounded-xl text-sm text-bark placeholder:text-bark/30 focus:outline-none focus:border-gold transition-all resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-bark/80 mb-1">
                      Preço (R$) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={form.price || ""}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          price: parseFloat(e.target.value) || 0,
                        })
                      }
                      placeholder="0,00"
                      className="w-full px-4 py-2.5 bg-parchment border border-cream rounded-xl text-sm text-bark placeholder:text-bark/30 focus:outline-none focus:border-gold transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-bark/80 mb-1">
                      Categoria
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          category: e.target.value as ProductCategory,
                        })
                      }
                      className="w-full px-4 py-2.5 bg-parchment border border-cream rounded-xl text-sm text-bark focus:outline-none focus:border-gold transition-all"
                    >
                      {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.inStock}
                      onChange={(e) =>
                        setForm({ ...form, inStock: e.target.checked })
                      }
                      className="w-4 h-4 rounded accent-gold"
                    />
                    <span className="text-sm text-bark/80">Disponível</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) =>
                        setForm({ ...form, featured: e.target.checked })
                      }
                      className="w-4 h-4 rounded accent-gold"
                    />
                    <span className="text-sm text-bark/80">Destaque</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.customizable}
                      onChange={(e) =>
                        setForm({ ...form, customizable: e.target.checked })
                      }
                      className="w-4 h-4 rounded accent-gold"
                    />
                    <span className="text-sm text-bark/80">Personalizável</span>
                  </label>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-cream flex items-center justify-end gap-3">
                <button
                  onClick={closeForm}
                  className="px-5 py-2.5 text-sm text-bark/60 hover:text-bark transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  disabled={!form.name.trim() || form.price <= 0 || saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-dark disabled:opacity-40 disabled:cursor-not-allowed text-forest font-medium rounded-xl transition-colors"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  {creating ? "Criar Produto" : "Salvar"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-forest/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-warm-white rounded-2xl border border-cream p-6 text-center"
            >
              <h3 className="font-display text-xl text-gold font-semibold">
                Excluir Produto?
              </h3>
              <p className="text-sm text-bark/50 mt-2">
                Essa ação não pode ser desfeita.
              </p>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 py-2.5 text-sm text-bark/60 border border-cream rounded-xl hover:bg-cream transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 py-2.5 text-sm bg-mushroom hover:bg-mushroom-light text-white font-medium rounded-xl transition-colors"
                >
                  Excluir
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product list */}
      <div className="mt-6 bg-warm-white rounded-2xl border border-cream overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-12 h-12 text-sage/30 mx-auto" />
            <p className="text-bark/40 mt-4">
              {products.length === 0
                ? "Nenhum produto cadastrado. Crie o primeiro!"
                : "Nenhum produto encontrado."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-cream bg-parchment">
                  <th className="text-left text-xs font-medium text-bark/50 uppercase tracking-wider px-6 py-3">
                    Produto
                  </th>
                  <th className="text-left text-xs font-medium text-bark/50 uppercase tracking-wider px-6 py-3 hidden sm:table-cell">
                    Categoria
                  </th>
                  <th className="text-left text-xs font-medium text-bark/50 uppercase tracking-wider px-6 py-3">
                    Preço
                  </th>
                  <th className="text-left text-xs font-medium text-bark/50 uppercase tracking-wider px-6 py-3 hidden sm:table-cell">
                    Status
                  </th>
                  <th className="text-right text-xs font-medium text-bark/50 uppercase tracking-wider px-6 py-3">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream">
                {filtered.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-parchment/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {product.images[0] &&
                        !product.images[0].includes("placeholder") ? (
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-parchment flex-shrink-0">
                            <Image
                              src={product.images[0]}
                              alt=""
                              width={40}
                              height={40}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-parchment flex items-center justify-center flex-shrink-0">
                            <ImageIcon className="w-4 h-4 text-bark/30" />
                          </div>
                        )}
                        <div>
                          <span className="text-sm font-medium text-gold block">
                            {product.name}
                          </span>
                          <span className="text-xs text-bark/40 sm:hidden">
                            {CATEGORY_LABELS[product.category as ProductCategory]}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className="text-xs px-2.5 py-1 rounded-full bg-cream text-bark/60">
                        {CATEGORY_LABELS[product.category as ProductCategory]}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-sage">
                        {formatCurrency(product.price)}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span
                        className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase",
                          product.inStock
                            ? "bg-moss/20 text-sage"
                            : "bg-mushroom/20 text-mushroom"
                        )}
                      >
                        {product.inStock ? "Disponível" : "Esgotado"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEdit(product)}
                          className="p-2 rounded-lg text-bark/40 hover:text-gold hover:bg-cream transition-all"
                          title="Editar"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(product.id)}
                          className="p-2 rounded-lg text-bark/40 hover:text-mushroom hover:bg-mushroom/10 transition-all"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
