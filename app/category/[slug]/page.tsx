import Header from "@/components/header"
import Footer from "@/components/footer"
import TaskGrid from "@/components/task-grid"
import LargeButton from "@/components/large-button"
import { categories, getTasksByCategory } from "@/lib/data"
import { notFound } from "next/navigation"

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.id,
  }))
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = categories.find((c) => c.id === slug)
  const tasks = getTasksByCategory(slug)

  if (!category || !tasks) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        {/* Back Button */}
        <div className="mb-8">
          <LargeButton href="/" variant="secondary">
            ← Артқа қайту
          </LargeButton>
        </div>

        {/* Category Header */}
        <div className="bg-card border-4 border-border rounded-3xl p-8 md:p-12 mb-12">
          <div className="text-7xl mb-4">{category.icon}</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground text-balance">{category.title}</h1>
          <p className="text-2xl text-muted-foreground mb-4">{category.description}</p>
          <p className="text-xl font-semibold text-primary">{tasks.length} тапсырма</p>
        </div>

        {/* Tasks Grid */}
        <section>
          <h2 className="text-4xl font-bold mb-8 text-foreground text-center">Тапсырмалар</h2>
          <TaskGrid tasks={tasks} categoryId={slug} />
        </section>
      </main>

      <Footer />
    </div>
  )
}
