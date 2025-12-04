import CategoryCard from "./category-card"
import type { Category } from "@/lib/types"

interface CategoryGridProps {
  categories: Category[]
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {categories.map((category, index) => (
        <CategoryCard
          key={category.id}
          id={category.id}
          title={category.title}
          icon={category.icon}
          color={["primary", "secondary", "accent"][index % 3] as "primary" | "secondary" | "accent"}
          taskCount={category.taskCount}
          description={category.description}
        />
      ))}
    </div>
  )
}
