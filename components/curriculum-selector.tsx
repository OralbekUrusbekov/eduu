// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import curriculum from "@/data/curriculum.json"

// export default function CurriculumSelector() {
//   const [selectedQuarter, setSelectedQuarter] = useState(0)

//   const quarter = curriculum.quarters[selectedQuarter]

//   return (
//     <div className="w-full">
//       <div className="mb-8">
//         <h3 className="text-3xl font-bold mb-6 text-foreground">Тоқсандарды таңдаңыз</h3>
//         <div className="flex gap-4 flex-wrap">
//           {curriculum.quarters.map((q, idx) => (
//             <button
//               key={q.id}
//               onClick={() => setSelectedQuarter(idx)}
//               className={`px-8 py-4 rounded-2xl border-4 font-bold text-lg transition-all ${
//                 selectedQuarter === idx
//                   ? "bg-primary text-white border-primary"
//                   : "bg-card text-foreground border-border hover:border-primary"
//               }`}
//             >
//               {q.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       {quarter && (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {quarter.weeks.map((week) => (
//             <Link
//               key={week.id}
//               href={`/curriculum?quarter=${selectedQuarter}&week=${week.id}`}
//               className="group p-6 bg-card rounded-2xl border-4 border-border hover:border-primary hover:bg-accent transition-all"
//             >
//               <h4 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary">
//                 {week.number}-апта: {week.title}
//               </h4>
//               <p className="text-muted-foreground mb-4">{week.dateRange}</p>
//               <div className="flex items-center gap-2 text-primary font-bold">
//                 <span>{week.lessons.length} сабақ</span>
//                 <span>→</span>
//               </div>
//             </Link>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }
