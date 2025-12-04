import Header from "@/components/header"
import Footer from "@/components/footer"
import LargeButton from "@/components/large-button"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        {/* Hero Section */}
        <section className="mb-12 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground text-balance">
            Балаларға арналған інклюзивті білім
          </h2>
          <p className="text-2xl text-muted-foreground mb-8 text-balance">
            Ерекше балаларға сөйлеу, зейін, оқу дағдыларын дамыту үшін арнайытталған интерактивті тапсырмалар
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <LargeButton href="/select-needs" variant="primary">
              📚 Оқу жоспарын бастау
            </LargeButton>
          </div>
        </section>

        {/* Curriculum Structure Section */}
        <section className="bg-card rounded-3xl p-8 md:p-12 border-4 border-border mb-12">
          <h3 className="text-4xl font-bold mb-8 text-foreground text-center">📋 Оқу жоспарының құрылымы</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">📅</div>
              <h4 className="text-2xl font-bold mb-3 text-foreground">112 сабақ</h4>
              <p className="text-lg text-muted-foreground">
                Екі тоқсан ішінде 56+56 сабақтан тұратын толық материалдар
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📖</div>
              <h4 className="text-2xl font-bold mb-3 text-foreground">Апталық сабақтар</h4>
              <p className="text-lg text-muted-foreground">Әр апта нақты тақырыптар бойынша 7 сабақтан құралған</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">✅</div>
              <h4 className="text-2xl font-bold mb-3 text-foreground">Интерактивтік тапсырмалар</h4>
              <p className="text-lg text-muted-foreground">
                Әр сабақта аудио, сурет және баланың ерекшеліктеріне бейімделген тапсырмалар
              </p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-accent rounded-3xl p-8 md:p-12 border-4 border-border mb-12">
          <h3 className="text-4xl font-bold mb-8 text-foreground text-center">Неге Інклюзивті Бала?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">♿</div>
              <h4 className="text-2xl font-bold mb-3 text-foreground">Инклюзия</h4>
              <p className="text-lg text-muted-foreground">Барлық балаларға қолжетімді деңгейде білім</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🎨</div>
              <h4 className="text-2xl font-bold mb-3 text-foreground">Тыныш дизайн</h4>
              <p className="text-lg text-muted-foreground">Балаларды бөлдірмейтін дизайнмен жасалған интерфейс</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📖</div>
              <h4 className="text-2xl font-bold mb-3 text-foreground">Интерактивтік</h4>
              <p className="text-lg text-muted-foreground">
                Әр сабақта түрлі ерекшеліктердің деңгейлеріне бейімделген тапсырмалар
              </p>
            </div>
          </div>
        </section>

        {/* Special Needs Types */}
        <section className="bg-card rounded-3xl p-8 md:p-12 border-4 border-border">
          <h3 className="text-4xl font-bold mb-8 text-foreground text-center">Қолдау көрсететін ерекшеліктер</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-background rounded-2xl p-6 border-2 border-primary text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h4 className="text-xl font-bold mb-2 text-foreground">СДВГ</h4>
              <p className="text-base text-muted-foreground">Назар тапшылығы мен гиперактивтілік</p>
            </div>
            <div className="bg-background rounded-2xl p-6 border-2 border-primary text-center">
              <div className="text-4xl mb-3">🗣️</div>
              <h4 className="text-xl font-bold mb-2 text-foreground">Сөйлеу</h4>
              <p className="text-base text-muted-foreground">Сөйлеу тілі бұзылғандығы</p>
            </div>
            <div className="bg-background rounded-2xl p-6 border-2 border-primary text-center">
              <div className="text-4xl mb-3">👁️</div>
              <h4 className="text-xl font-bold mb-2 text-foreground">Есту/Көру</h4>
              <p className="text-base text-muted-foreground">Арнайы сенсорлық дамыту</p>
            </div>
            <div className="bg-background rounded-2xl p-6 border-2 border-primary text-center">
              <div className="text-4xl mb-3">🧠</div>
              <h4 className="text-xl font-bold mb-2 text-foreground">Интеллектуалды</h4>
              <p className="text-base text-muted-foreground">Интеллектуалды даму ерекшеліктері</p>
            </div>
            <div className="bg-background rounded-2xl p-6 border-2 border-primary text-center">
              <div className="text-4xl mb-3">💚</div>
              <h4 className="text-xl font-bold mb-2 text-foreground">Эмоционалды</h4>
              <p className="text-base text-muted-foreground">Эмоционалды-мінез-құлықтық ерекшеліктер</p>
            </div>
            <div className="bg-background rounded-2xl p-6 border-2 border-primary text-center">
              <div className="text-4xl mb-3">⭐</div>
              <h4 className="text-xl font-bold mb-2 text-foreground">Дарынды</h4>
              <p className="text-base text-muted-foreground">Дарынды және талантты балалар</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <LargeButton href="/select-needs" variant="primary">
              Оқу жоспарын бастау →
            </LargeButton>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
