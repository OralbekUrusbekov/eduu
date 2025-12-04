import Link from "next/link"

interface CategoryCardProps {
  id: string
  title: string
  icon: string
  color: "primary" | "secondary" | "accent"
  taskCount: number
  description: string
}

export default function CategoryCard({ id, title, icon, color, taskCount, description }: CategoryCardProps) {
  const colorStyles = {
    primary: "bg-primary/10 border-primary/30 hover:bg-primary/15",
    secondary: "bg-secondary/10 border-secondary/30 hover:bg-secondary/15",
    accent: "bg-accent/10 border-accent/30 hover:bg-accent/15",
  }

  return (
    <Link href={`/category/${id}`}>
      <div
        className={`${colorStyles[color]} border-4 rounded-3xl p-8 cursor-pointer transition-all duration-200 hover:shadow-xl hover:scale-105 h-full`}
      >
        <div className="text-6xl mb-4">{icon}</div>
        <h2 className="text-3xl font-bold mb-2 text-foreground text-pretty">{title}</h2>
        <p className="text-lg text-muted-foreground mb-4">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">{taskCount} тапсырма</span>
          <span className="text-3xl">→</span>
        </div>
      </div>
    </Link>
  )
}
