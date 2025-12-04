import Link from "next/link"

interface TaskCardProps {
  id: string
  categoryId: string
  title: string
  icon: string
  difficulty: "easy" | "medium" | "hard"
}

export default function TaskCard({ id, categoryId, title, icon, difficulty }: TaskCardProps) {
  const difficultyColors = {
    easy: "bg-accent/20 text-accent-foreground",
    medium: "bg-secondary/20 text-secondary-foreground",
    hard: "bg-primary/20 text-primary-foreground",
  }

  const difficultyLabels = {
    easy: "Қарапайым",
    medium: "Орта",
    hard: "Қиын",
  }

  return (
    <Link href={`/category/${categoryId}/task/${id}`}>
      <div className="bg-card border-4 border-border rounded-3xl p-6 cursor-pointer transition-all duration-200 hover:shadow-xl hover:scale-105 h-full">
        <div className="text-5xl mb-4">{icon}</div>
        <h3 className="text-2xl font-bold mb-3 text-foreground text-pretty">{title}</h3>
        <div className={`inline-block ${difficultyColors[difficulty]} px-4 py-2 rounded-full text-lg font-semibold`}>
          {difficultyLabels[difficulty]}
        </div>
      </div>
    </Link>
  )
}
