import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "casinha-fada-01",
    name: "Casinha de Fada no Pote",
    description:
      "Pequeno cenario encantado dentro de um pote de vidro, com detalhes de cogumelos, musgo e uma casinha de fada iluminada. Perfeita para decoracao ou presente especial.",
    price: 89.9,
    category: "casinhas-magicas",
    images: ["/images/placeholder-product.svg"],
    featured: true,
    customizable: true,
    inStock: true,
  },
  {
    id: "casinha-duende-02",
    name: "Casinha de Duende Encantada",
    description:
      "Cenario em miniatura com uma casinha de duende cercada por vegetacao magica, pedras e elementos naturais. Cada peca e unica.",
    price: 129.9,
    category: "casinhas-magicas",
    images: ["/images/placeholder-product.svg"],
    featured: true,
    customizable: true,
    inStock: true,
  },
  {
    id: "fada-biscuit-01",
    name: "Fada da Floresta",
    description:
      "Boneca de biscuit (ceramica fria) representando uma fada da floresta com asas delicadas e detalhes pintados a mao.",
    price: 65.0,
    category: "bonecos-biscuit",
    images: ["/images/placeholder-product.svg"],
    featured: true,
    customizable: true,
    inStock: true,
  },
  {
    id: "duende-biscuit-02",
    name: "Duende Guardiao",
    description:
      "Pequeno duende guardiao feito em biscuit, com expressao unica e detalhes artesanais. Peca decorativa ou colecionavel.",
    price: 55.0,
    category: "bonecos-biscuit",
    images: ["/images/placeholder-product.svg"],
    featured: false,
    customizable: true,
    inStock: true,
  },
  {
    id: "cinzeiro-cogumelo-01",
    name: "Cinzeiro Cogumelo Mistico",
    description:
      "Cinzeiro artesanal com design de cogumelo mistico. Une funcionalidade e arte em uma peca unica e encantadora.",
    price: 45.0,
    category: "cinzeiros",
    images: ["/images/placeholder-product.svg"],
    featured: true,
    customizable: false,
    inStock: true,
  },
  {
    id: "cinzeiro-tronco-02",
    name: "Cinzeiro Tronco Encantado",
    description:
      "Cinzeiro esculpido como um tronco de arvore magica, com detalhes de folhas e musgo. Funcional e decorativo.",
    price: 55.0,
    category: "cinzeiros",
    images: ["/images/placeholder-product.svg"],
    featured: false,
    customizable: false,
    inStock: true,
  },
  {
    id: "incensario-lua-01",
    name: "Incensario Lua Crescente",
    description:
      "Porta-incenso em formato de lua crescente com detalhes dourados. Transforma o momento de acender incenso em um ritual magico.",
    price: 42.0,
    category: "incensarios",
    images: ["/images/placeholder-product.svg"],
    featured: true,
    customizable: false,
    inStock: true,
  },
  {
    id: "incensario-cascata-02",
    name: "Incensario Cascata Mistica",
    description:
      "Incensario de cascata com tema mistico. A fumaca desce como uma cachoeira encantada, criando um efeito visual hipnotizante.",
    price: 75.0,
    category: "incensarios",
    images: ["/images/placeholder-product.svg"],
    featured: false,
    customizable: false,
    inStock: true,
  },
  {
    id: "decorativo-altar-01",
    name: "Mini Altar Mistico",
    description:
      "Peca decorativa para compor altares e espacos espirituais. Feita com elementos naturais e simbolismo magico.",
    price: 98.0,
    category: "decorativos",
    images: ["/images/placeholder-product.svg"],
    featured: true,
    customizable: true,
    inStock: true,
  },
  {
    id: "decorativo-cogumelo-02",
    name: "Cogumelo Decorativo Grande",
    description:
      "Cogumelo decorativo em tamanho maior, ideal para estantes, mesas ou jardins internos. Cores vibrantes e acabamento detalhado.",
    price: 68.0,
    category: "decorativos",
    images: ["/images/placeholder-product.svg"],
    featured: false,
    customizable: true,
    inStock: true,
  },
  {
    id: "personalizado-01",
    name: "Peca Personalizada",
    description:
      "Encomende uma peca exclusiva! Escolha o tema, cores e estilo. Cada criacao e feita sob medida, respeitando a identidade mistica da marca.",
    price: 150.0,
    category: "personalizados",
    images: ["/images/placeholder-product.svg"],
    featured: true,
    customizable: true,
    inStock: true,
  },
];

export function getProductsByCategory(category: string): Product[] {
  if (category === "todos") return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
