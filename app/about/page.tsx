import Header from "@/components/header"
import Footer from "@/components/footer"
import LargeButton from "@/components/large-button"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        {/* Back Button */}
        <div className="mb-8">
          <LargeButton href="/" variant="secondary">
            ← Басты бетке қайту
          </LargeButton>
        </div>

        {/* Page Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-12 text-foreground text-center text-balance">
          Інклюзивті Бала туралы
        </h1>

        {/* Mission Section */}
        <section className="bg-primary/10 border-4 border-primary/30 rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-4xl font-bold mb-6 text-foreground">🎯 Біздің миссия</h2>
          <p className="text-2xl text-foreground leading-relaxed mb-4">
            "Інклюзивті Бала" платформасы ерекше балаларға барлық түрлі білім беру қажеттіліктерінде қолдау көрсетуге
            арналған. Біз сөйлеу дамыту, зейін дамыту, оқу дағдыларын қалыптастыру және әлеуметтік дағдыларын дамыту
            үшін интерактивті, қолжетімді және балаларға арналған тапсырмалар ұсынамыз.
          </p>
          <p className="text-2xl text-foreground leading-relaxed">
            Әр баланың өзіндік қарқыны және қажеттіліктері болатынын түсінеміз. Сондықтан біз әр баланың үйреніп жүргена
            ынамын арттырқалай деп ұмтыл барлық категорияда оңай, орта және қиын сынақтар ұсынамыз.
          </p>
        </section>

        {/* How to Use Section */}
        <section className="mb-12">
          <h2 className="text-4xl font-bold mb-8 text-foreground text-center">📖 Қалай пайдаланады?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Step 1 */}
            <div className="bg-secondary/10 border-4 border-secondary/30 rounded-3xl p-8">
              <div className="text-6xl font-bold text-secondary mb-4">1</div>
              <h3 className="text-3xl font-bold mb-4 text-foreground">Категория таңдаңыз</h3>
              <p className="text-lg text-foreground">
                Басты бетке қайтыңыз және балаңыздың қажеттіліктеріне сай категория таңдаңыз.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-accent/10 border-4 border-accent/30 rounded-3xl p-8">
              <div className="text-6xl font-bold text-accent mb-4">2</div>
              <h3 className="text-3xl font-bold mb-4 text-foreground">Тапсырма таңдаңыз</h3>
              <p className="text-lg text-foreground">
                Балаңыздың деңгейіне сай (қарапайым, орта, қиын) тапсырма таңдаңыз.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-primary/10 border-4 border-primary/30 rounded-3xl p-8">
              <div className="text-6xl font-bold text-primary mb-4">3</div>
              <h3 className="text-3xl font-bold mb-4 text-foreground">Нұсқамалар оқыңыз</h3>
              <p className="text-lg text-foreground">
                Барлық нұсқамалар, суреттер және кеңестер құрама берілген. Қадам бойынша сәтті болыңыз.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-card border-4 border-border rounded-3xl p-8">
              <div className="text-6xl font-bold text-foreground mb-4">4</div>
              <h3 className="text-3xl font-bold mb-4 text-foreground">Қарау және ынамдандыру</h3>
              <p className="text-lg text-foreground">
                Балаңыз тапсырманы бітігенде, оны мадақтаңыз және келесі тапсырмаға өтіңіз.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Overview */}
        <section className="mb-12">
          <h2 className="text-4xl font-bold mb-8 text-foreground text-center">📚 Категориялар</h2>

          <div className="space-y-6">
            <div className="bg-card border-4 border-border rounded-3xl p-8">
              <div className="flex gap-4 items-start">
                <span className="text-5xl">🗣️</span>
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-foreground">Сөйлеу дамыту</h3>
                  <p className="text-lg text-foreground">
                    Дыбыс құра білу, сөздік қорын байыту, сөйлем құрау дағдыларын дамыту. Логопедиялық жаттығулар.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border-4 border-border rounded-3xl p-8">
              <div className="flex gap-4 items-start">
                <span className="text-5xl">👁️</span>
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-foreground">Зейін және есте сақтау</h3>
                  <p className="text-lg text-foreground">
                    Зейінді жүргіте білу, есте сақтау ықтимал арту, концентрация дағдыларын дамыту.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border-4 border-border rounded-3xl p-8">
              <div className="flex gap-4 items-start">
                <span className="text-5xl">📖</span>
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-foreground">Оқу және әріп тану</h3>
                  <p className="text-lg text-foreground">
                    Әріптерді тану, оқыға үйрету, мәтін түсіну дағдыларын қалыптастыру. Әліппе негіздері.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border-4 border-border rounded-3xl p-8">
              <div className="flex gap-4 items-start">
                <span className="text-5xl">🤝</span>
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-foreground">Әлеуметтік дағдылар</h3>
                  <p className="text-lg text-foreground">
                    Өзінің байланыс дағдыларын дамыту, адамдармен сәтті қарым-қатынас құруды үйрету.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border-4 border-border rounded-3xl p-8">
              <div className="flex gap-4 items-start">
                <span className="text-5xl">✋</span>
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-foreground">Ұсақ моторика</h3>
                  <p className="text-lg text-foreground">
                    Қол қозғалысын, жұмсақ моторикасын дамыту, ынамды анықтау жұмыстарын орындау.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border-4 border-border rounded-3xl p-8">
              <div className="flex gap-4 items-start">
                <span className="text-5xl">😊</span>
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-foreground">Эмоция және мінез-құлық</h3>
                  <p className="text-lg text-foreground">
                    Өндіктерін түсіну, өндіктерді реттей білу, жағымды мінез-құлық құруды үйрету.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Support Section */}
        <section className="bg-accent/10 border-4 border-accent/30 rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-4xl font-bold mb-6 text-foreground">💬 Қолдау және пікір</h2>
          <p className="text-xl text-foreground mb-6">
            Егер сұрағы болса немесе пікір айтқыңыз келсе, біздің команданың сосымен байланысыңыз. Қараван құрылымын
            түзіп отырмын және балаңыздың өндіктеріне ілесе отырып жыл бөлек платформасын өндік қармамын.
          </p>
          <LargeButton href="/" variant="primary">
            Кері қай
          </LargeButton>
        </section>
      </main>

      <Footer />
    </div>
  )
}
