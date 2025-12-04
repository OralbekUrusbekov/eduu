import type { SpecialNeedsType } from "./types"

export const specialNeedsTypes: SpecialNeedsType[] = [
  {
    id: "ADHD",
    nameKz: "СДВГ (Назар тапшылығы)",
    descriptionKz: "Назарын ұзақ ұстай алмайды, тез алаңдайды, үнемі қозғалыста",
    characteristics: ["Назарын шоғырландыра алмайды", "Тез ынамайды", "Гиперактивтілік"],
    adaptations: {
      taskDuration: "5-10 минут",
      taskSize: "кіші",
      reinforcement: "жиі ынамдырумен",
      breakFrequency: "көп демалыс",
      stimulation: "ярки, қозғалмалы контент",
    },
  },
  {
    id: "speechDisorder",
    nameKz: "Сөйлеу тілі бұзылғанлығы",
    descriptionKz: "Дыбыс айтуда, сөйлем құруда қиындықтар",
    characteristics: ["Дыбыс айтуда қателік", "Сөлеу темпі баяу", "Сөйлемді құруда қиындық"],
    adaptations: {
      taskDuration: "15-20 минут",
      taskSize: "орташа",
      reinforcement: "қайталау және практика",
      breakFrequency: "орта",
      stimulation: "аудио қолдану",
    },
  },
  {
    id: "hearingVision",
    nameKz: "Есту/Көру қабілеті бұзылғанлығы",
    descriptionKz: "Ақпаратты қабылдауда ерекшеліктер",
    characteristics: ["Есту немесе көру ресурстарына сәйкес адаптация қажет", "Өндіктенген визуалды/аудио қолдану"],
    adaptations: {
      taskDuration: "20 минут",
      taskSize: "орташа",
      reinforcement: "мультимодалды (құру + аудио)",
      breakFrequency: "орта",
      stimulation: "үлкен суреттер, айқын мәтін",
    },
  },
  {
    id: "intellectual",
    nameKz: "Интеллектуалды дамуындағы ерекшелік",
    descriptionKz: "Оқу, есте сақтау деңгейі баяу, тапсырма көлемін азайту керек",
    characteristics: ["Оқу жылдамдығы баяу", "Есте сақтау сыйымдылығы төмен", "Ұшқарлық деңгейі төмен"],
    adaptations: {
      taskDuration: "10-15 минут",
      taskSize: "өте кіші",
      reinforcement: "ықпалды ынамдырумен",
      breakFrequency: "жиі демалыс",
      stimulation: "таңдатылған контент",
    },
  },
  {
    id: "emotionalBehavior",
    nameKz: "Эмоциялық-ерік саласы бұзылғанлығы",
    descriptionKz: "Мінез-құлық қиындықтары, аштуланшақтық, әлеуметтеу қиындықтары",
    characteristics: ["Мінез-құлық өзгерістері", "Эмоциялық реактивтілік", "Әлеуметтік дағдылар азаяды"],
    adaptations: {
      taskDuration: "15 минут",
      taskSize: "орташа",
      reinforcement: "оңтайлы ынамдырумен",
      breakFrequency: "орта",
      stimulation: "тыныш, балта аймағын құрайтын контент",
    },
  },
  {
    id: "gifted",
    nameKz: "Дарынды балалар",
    descriptionKz: "Жоғары қабілет, тез түсіну, күрделендірілген материал қажет",
    characteristics: ["Жоғары есте сақтау", "Тез қабылдау", "Қосымша сынды ойлау"],
    adaptations: {
      taskDuration: "20-30 минут",
      taskSize: "ірі",
      reinforcement: "қосымша сынды тапсырмалар",
      breakFrequency: "аз демалыс",
      stimulation: "күрделендірілген, ынамдырарлық контент",
    },
  },
]

export function getSpecialNeedsType(id: string): SpecialNeedsType | undefined {
  return specialNeedsTypes.find((t) => t.id === id)
}
