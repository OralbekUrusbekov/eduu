"use client"

import { useState } from "react"
import Link from "next/link"
import { specialNeedsTypes } from "@/lib/special-needs"
import LargeButton from "./large-button"

export default function SpecialNeedsSelector() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground text-balance">
            Балаңыздың ерекшеліктерін таңдаңыз
          </h1>
          <p className="text-xl text-muted-foreground text-balance">
            Балаңызға ең сәйкес категорияны таңдаңыз, оны оқу материалдары оның қажеттіліктеріне сәйкес болады
          </p>
        </div>

        {/* Special Needs Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {specialNeedsTypes.map((type) => (
            <div
              key={type.id}
              onClick={() => setSelected(type.id)}
              className={`border-4 rounded-3xl p-6 cursor-pointer transition-all duration-200 ${
                selected === type.id
                  ? "bg-primary border-primary scale-105"
                  : "bg-card border-border hover:border-primary hover:shadow-lg"
              }`}
            >
              <h3 className={`text-2xl font-bold mb-2 ${selected === type.id ? "text-white" : "text-foreground"}`}>
                {type.nameKz}
              </h3>
              <p className={`text-base mb-4 ${selected === type.id ? "text-white" : "text-muted-foreground"}`}>
                {type.descriptionKz}
              </p>
              <div className={`space-y-2 mb-4 ${selected === type.id ? "text-white" : "text-foreground"}`}>
                {type.characteristics.map((char, idx) => (
                  <div key={idx} className="text-sm flex items-start gap-2">
                    <span className="text-lg">•</span>
                    <span>{char}</span>
                  </div>
                ))}
              </div>
              <div className={`text-xs ${selected === type.id ? "text-white" : "text-muted-foreground"}`}>
                <p className="font-semibold mb-1">Ұсынамалар:</p>
                <ul className="space-y-1">
                  <li>⏱️ {type.adaptations.taskDuration}</li>
                  <li>📏 {type.adaptations.taskSize}</li>
                  <li>⭐ {type.adaptations.reinforcement}</li>
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        {selected && (
          <div className="text-center">
           <Link href={`/curriculum?needs=${selected}`}>
              <LargeButton variant="primary">
                {selected === "gifted" ? "Бұл сәйкес, сәтке сәт!" : "Жалғастыру →"}
              </LargeButton>
            </Link>
          </div>
        )}

        {/* Divider */}
        <div className="my-12 border-t-4 border-border"></div>

        {/* Info Section */}
        <div className="bg-card rounded-3xl border-4 border-border p-8">
          <h2 className="text-3xl font-bold mb-6 text-foreground text-center">Инклюзивті Бала Туралы</h2>
          <p className="text-lg text-muted-foreground text-center mb-4">
            Бұл платформа ерекше балаларға арналған интерактивті білім беру орталығы. Барлық материалдар балаңыздың
            ерекше қажеттіліктеріне сәйкес адаптталған.
          </p>
          <p className="text-lg text-muted-foreground text-center">
            Сөйлеу дамытуынан бастап эмоциялық дағдыларына дейін, біздің платформасы балаңыздың дамуының әр сатысында
            көмектеседі.
          </p>
        </div>
      </div>
    </div>
  )
}
