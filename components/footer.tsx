export default function Footer() {
  return (
    <footer className="bg-muted mt-12 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-2 text-foreground">Інклюзивті Бала</h3>
            <p className="text-muted-foreground">Барлық балаларға арналған білім беру платформасы</p>
          </div>
          <div>
            <h4 className="font-bold mb-2 text-foreground">Категориялар</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>Сөйлеу дамыту</li>
              <li>Зейін дамыту</li>
              <li>Оқу дағдылары</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2 text-foreground">Қоршау</h4>
            <p className="text-muted-foreground text-sm">Ерекше балаларға арналған психолог-сынамалы платформа</p>
          </div>
        </div>
        <div className="border-t border-border pt-6 text-center text-muted-foreground">
          <p>&copy; 2025 Інклюзивті Бала. Барлық құқықтары сақталған.</p>
        </div>
      </div>
    </footer>
  )
}
