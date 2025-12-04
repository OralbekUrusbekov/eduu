import SpecialNeedsSelector from "@/components/special-needs-selector"

export const metadata = {
  title: "Ерекшеліктерді таңдау",
  description: "Арнайы білім беру қажеттіліктері"
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}


export default function SelectNeedsPage() {
  return <SpecialNeedsSelector />
}
