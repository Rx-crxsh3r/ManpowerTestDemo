export function formatSAR(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "SAR",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace("SAR", "SAR ");
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
