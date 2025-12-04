import Link from "next/link"

export default function Header() {
  return (
    <header className="bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="text-5xl font-bold">📚</div>
          <div>
            <h1 className="text-2xl font-bold text-pretty">SÓYLE!</h1>
            <p className="text-sm opacity-90">Интерактивті Сөйлету Әліппесі</p>
          </div>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="/" className="text-lg font-semibold hover:opacity-80 transition">
            Басты бет
          </Link>
          <Link href="/select-needs" className="text-lg font-semibold hover:opacity-80 transition">
            Ерекшелікті өзгерту
          </Link>
          <Link href="/curriculum" className="text-lg font-semibold hover:opacity-80 transition">
            Оқу жоспары
          </Link>
          <Link href="/select-needs" className="text-lg font-semibold hover:opacity-80 transition">
            Ерекшеліктер
          </Link>
          <Link href="/about" className="text-lg font-semibold hover:opacity-80 transition">
            Туралы
          </Link>
        </nav>
      </div>
    </header>
  )
}
