import { CartItem } from "@/types";
import { formatCurrency } from "./utils";

const WHATSAPP_NUMBER = "5562998231448";

function buildCartMessage(items: CartItem[], customerName: string, notes: string): string {
  const header = `*Novo Pedido - Nay Artesanatos Misticos*`;
  const divider = `─────────────────────`;

  const itemLines = items
    .map(
      (item, i) =>
        `${i + 1}. *${item.product.name}*\n   Qtd: ${item.quantity} | ${formatCurrency(item.product.price * item.quantity)}`
    )
    .join("\n\n");

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const parts = [
    header,
    divider,
    `*Cliente:* ${customerName}`,
    divider,
    itemLines,
    divider,
    `*Total: ${formatCurrency(total)}*`,
  ];

  if (notes.trim()) {
    parts.push(`\n*Observacoes:* ${notes}`);
  }

  parts.push(`\n_Pedido enviado pelo site_`);

  return parts.join("\n");
}

function buildQuoteMessage(
  customerName: string,
  description: string,
  pieceType: string,
  colors: string,
  deadline: string
): string {
  const parts = [
    `*Solicitacao de Orcamento - Nay Artesanatos Misticos*`,
    `─────────────────────`,
    `*Cliente:* ${customerName}`,
    `*Tipo de Peca:* ${pieceType}`,
    `*Cores/Estilo:* ${colors || "A combinar"}`,
    `*Prazo Desejado:* ${deadline || "Sem urgencia"}`,
    `─────────────────────`,
    `*Descricao:*\n${description}`,
    `\n_Orcamento solicitado pelo site_`,
  ];

  return parts.join("\n");
}

export function openWhatsAppOrder(items: CartItem[], customerName: string, notes: string): void {
  const message = buildCartMessage(items, customerName, notes);
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
}

export function openWhatsAppQuote(
  customerName: string,
  description: string,
  pieceType: string,
  colors: string,
  deadline: string
): void {
  const message = buildQuoteMessage(customerName, description, pieceType, colors, deadline);
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
}

export function openWhatsAppDirect(message?: string): void {
  const encoded = message ? encodeURIComponent(message) : "";
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}${encoded ? `?text=${encoded}` : ""}`,
    "_blank"
  );
}
