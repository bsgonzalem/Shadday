export function formatPrice(price: number): string {
  return price.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
}

export function getProductPrice(
  price: number,
  discountPrice?: number
) {
  return discountPrice ?? price
}
