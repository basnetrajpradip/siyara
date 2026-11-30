// Body measurements in inches. TODO(business): confirm against the real garments.

export type SizeChart = {
  title: string
  note: string
  columns: string[]
  rows: string[][]
}

export const sizeCharts: SizeChart[] = [
  {
    title: "Kurtis",
    note: "Measure around the fullest part of your bust and hips, and the narrowest part of your waist.",
    columns: ["Size", "Bust", "Waist", "Hip"],
    rows: [
      ["XS", "32", "26", "36"],
      ["S", "34", "28", "38"],
      ["M", "36", "30", "40"],
      ["L", "38", "32", "42"],
      ["XL", "40", "34", "44"],
      ["XXL", "42", "36", "46"],
    ],
  },
  {
    title: "Lehengas",
    note: "Lehenga skirts have a drawstring and fit about 2 inches either side of the waist shown.",
    columns: ["Size", "Bust", "Waist", "Length"],
    rows: [
      ["S", "34", "28", "40"],
      ["M", "36", "30", "41"],
      ["L", "38", "32", "42"],
      ["XL", "40", "34", "42"],
    ],
  },
  {
    title: "Saree blouses",
    note: "Saree blouse sizes are the bust measurement. Sarees themselves are free size (about 5.5 m).",
    columns: ["Size", "Bust", "Under bust", "Shoulder"],
    rows: [
      ["32", "32", "27", "13.5"],
      ["34", "34", "29", "14"],
      ["36", "36", "31", "14.5"],
      ["38", "38", "33", "15"],
      ["40", "40", "35", "15.5"],
    ],
  },
]
