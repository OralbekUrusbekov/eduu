import TaskCard from "./task-card"
import type { Task } from "@/lib/types"

interface TaskGridProps {
  tasks: Task[]
  categoryId: string
}

export default function TaskGrid({ tasks, categoryId }: TaskGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          categoryId={categoryId}
          title={task.title}
          icon={task.icon}
          difficulty={task.difficulty}
        />
      ))}
    </div>
  )
}
