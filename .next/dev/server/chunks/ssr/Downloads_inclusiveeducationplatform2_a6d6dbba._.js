module.exports = [
"[project]/Downloads/inclusiveeducationplatform2/lib/special-needs.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSpecialNeedsType",
    ()=>getSpecialNeedsType,
    "specialNeedsTypes",
    ()=>specialNeedsTypes
]);
const specialNeedsTypes = [
    {
        id: "ADHD",
        nameKz: "СДВГ (Назар тапшылығы)",
        descriptionKz: "Назарын ұзақ ұстай алмайды, тез алаңдайды, үнемі қозғалыста",
        characteristics: [
            "Назарын шоғырландыра алмайды",
            "Тез ынамайды",
            "Гиперактивтілік"
        ],
        adaptations: {
            taskDuration: "5-10 минут",
            taskSize: "кіші",
            reinforcement: "жиі ынамдырумен",
            breakFrequency: "көп демалыс",
            stimulation: "ярки, қозғалмалы контент"
        }
    },
    {
        id: "speechDisorder",
        nameKz: "Сөйлеу тілі бұзылғанлығы",
        descriptionKz: "Дыбыс айтуда, сөйлем құруда қиындықтар",
        characteristics: [
            "Дыбыс айтуда қателік",
            "Сөлеу темпі баяу",
            "Сөйлемді құруда қиындық"
        ],
        adaptations: {
            taskDuration: "15-20 минут",
            taskSize: "орташа",
            reinforcement: "қайталау және практика",
            breakFrequency: "орта",
            stimulation: "аудио қолдану"
        }
    },
    {
        id: "hearingVision",
        nameKz: "Есту/Көру қабілеті бұзылғанлығы",
        descriptionKz: "Ақпаратты қабылдауда ерекшеліктер",
        characteristics: [
            "Есту немесе көру ресурстарына сәйкес адаптация қажет",
            "Өндіктенген визуалды/аудио қолдану"
        ],
        adaptations: {
            taskDuration: "20 минут",
            taskSize: "орташа",
            reinforcement: "мультимодалды (құру + аудио)",
            breakFrequency: "орта",
            stimulation: "үлкен суреттер, айқын мәтін"
        }
    },
    {
        id: "intellectual",
        nameKz: "Интеллектуалды дамуындағы ерекшелік",
        descriptionKz: "Оқу, есте сақтау деңгейі баяу, тапсырма көлемін азайту керек",
        characteristics: [
            "Оқу жылдамдығы баяу",
            "Есте сақтау сыйымдылығы төмен",
            "Ұшқарлық деңгейі төмен"
        ],
        adaptations: {
            taskDuration: "10-15 минут",
            taskSize: "өте кіші",
            reinforcement: "ықпалды ынамдырумен",
            breakFrequency: "жиі демалыс",
            stimulation: "таңдатылған контент"
        }
    },
    {
        id: "emotionalBehavior",
        nameKz: "Эмоциялық-ерік саласы бұзылғанлығы",
        descriptionKz: "Мінез-құлық қиындықтары, аштуланшақтық, әлеуметтеу қиындықтары",
        characteristics: [
            "Мінез-құлық өзгерістері",
            "Эмоциялық реактивтілік",
            "Әлеуметтік дағдылар азаяды"
        ],
        adaptations: {
            taskDuration: "15 минут",
            taskSize: "орташа",
            reinforcement: "оңтайлы ынамдырумен",
            breakFrequency: "орта",
            stimulation: "тыныш, балта аймағын құрайтын контент"
        }
    },
    {
        id: "gifted",
        nameKz: "Дарынды балалар",
        descriptionKz: "Жоғары қабілет, тез түсіну, күрделендірілген материал қажет",
        characteristics: [
            "Жоғары есте сақтау",
            "Тез қабылдау",
            "Қосымша сынды ойлау"
        ],
        adaptations: {
            taskDuration: "20-30 минут",
            taskSize: "ірі",
            reinforcement: "қосымша сынды тапсырмалар",
            breakFrequency: "аз демалыс",
            stimulation: "күрделендірілген, ынамдырарлық контент"
        }
    }
];
function getSpecialNeedsType(id) {
    return specialNeedsTypes.find((t)=>t.id === id);
}
}),
"[project]/Downloads/inclusiveeducationplatform2/components/large-button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LargeButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/inclusiveeducationplatform2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/inclusiveeducationplatform2/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
"use client";
;
;
function LargeButton({ href, onClick, children, variant = "primary", className = "", disabled = false }) {
    const baseStyles = "px-8 py-6 text-xl font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
    const variantStyles = {
        primary: "bg-primary text-primary-foreground hover:opacity-90",
        secondary: "bg-secondary text-secondary-foreground hover:opacity-90",
        accent: "bg-accent text-accent-foreground hover:opacity-90"
    };
    const buttonClass = `${baseStyles} ${variantStyles[variant]} ${className}`;
    if (href) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            href: href,
            className: buttonClass,
            children: children
        }, void 0, false, {
            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/large-button.tsx",
            lineNumber: 37,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: onClick,
        className: buttonClass,
        disabled: disabled,
        "aria-label": typeof children === "string" ? children : "",
        children: children
    }, void 0, false, {
        fileName: "[project]/Downloads/inclusiveeducationplatform2/components/large-button.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
}),
"[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SpecialNeedsSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/inclusiveeducationplatform2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/inclusiveeducationplatform2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/inclusiveeducationplatform2/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$lib$2f$special$2d$needs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/inclusiveeducationplatform2/lib/special-needs.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$components$2f$large$2d$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/inclusiveeducationplatform2/components/large-button.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function SpecialNeedsSelector() {
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col bg-background",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 max-w-6xl mx-auto w-full px-4 py-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center mb-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-5xl md:text-6xl font-bold mb-4 text-foreground text-balance",
                            children: "Балаңыздың ерекшеліктерін таңдаңыз"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                            lineNumber: 16,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xl text-muted-foreground text-balance",
                            children: "Балаңызға ең сәйкес категорияны таңдаңыз, оны оқу материалдары оның қажеттіліктеріне сәйкес болады"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                    lineNumber: 15,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$lib$2f$special$2d$needs$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["specialNeedsTypes"].map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            onClick: ()=>setSelected(type.id),
                            className: `border-4 rounded-3xl p-6 cursor-pointer transition-all duration-200 ${selected === type.id ? "bg-primary border-primary scale-105" : "bg-card border-border hover:border-primary hover:shadow-lg"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: `text-2xl font-bold mb-2 ${selected === type.id ? "text-white" : "text-foreground"}`,
                                    children: type.nameKz
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                    lineNumber: 36,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: `text-base mb-4 ${selected === type.id ? "text-white" : "text-muted-foreground"}`,
                                    children: type.descriptionKz
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                    lineNumber: 39,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `space-y-2 mb-4 ${selected === type.id ? "text-white" : "text-foreground"}`,
                                    children: type.characteristics.map((char, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm flex items-start gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-lg",
                                                    children: "•"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                                    lineNumber: 45,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: char
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                                    lineNumber: 46,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, idx, true, {
                                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                            lineNumber: 44,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                    lineNumber: 42,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `text-xs ${selected === type.id ? "text-white" : "text-muted-foreground"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-semibold mb-1",
                                            children: "Ұсынамалар:"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                            lineNumber: 51,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        "⏱️ ",
                                                        type.adaptations.taskDuration
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                                    lineNumber: 53,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        "📏 ",
                                                        type.adaptations.taskSize
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        "⭐ ",
                                                        type.adaptations.reinforcement
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                                    lineNumber: 55,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                            lineNumber: 52,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                                    lineNumber: 50,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, type.id, true, {
                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                            lineNumber: 27,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                selected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: `/curriculum?needs=${selected}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$components$2f$large$2d$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            variant: "primary",
                            children: selected === "gifted" ? "Бұл сәйкес, сәтке сәт!" : "Жалғастыру →"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                            lineNumber: 66,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                        lineNumber: 65,
                        columnNumber: 12
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                    lineNumber: 64,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "my-12 border-t-4 border-border"
                }, void 0, false, {
                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-card rounded-3xl border-4 border-border p-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl font-bold mb-6 text-foreground text-center",
                            children: "Инклюзивті Бала Туралы"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg text-muted-foreground text-center mb-4",
                            children: "Бұл платформа ерекше балаларға арналған интерактивті білім беру орталығы. Барлық материалдар балаңыздың ерекше қажеттіліктеріне сәйкес адаптталған."
                        }, void 0, false, {
                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$inclusiveeducationplatform2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg text-muted-foreground text-center",
                            children: "Сөйлеу дамытуынан бастап эмоциялық дағдыларына дейін, біздің платформасы балаңыздың дамуының әр сатысында көмектеседі."
                        }, void 0, false, {
                            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                            lineNumber: 83,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/inclusiveeducationplatform2/components/special-needs-selector.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=Downloads_inclusiveeducationplatform2_a6d6dbba._.js.map