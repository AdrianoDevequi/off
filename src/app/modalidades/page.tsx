import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { Button } from "@/components/ui/Button";

const modalities = [
    {
        category: "Fitness & Queima Calórica",
        items: [
            { name: "BIKE OFF", desc: "Ciclismo indoor intenso, pedalando ao ritmo de músicas inspiradoras. Melhora resistência e queima calorias." },
            { name: "FITDANCE", desc: "Programa de dança que mistura ritmos e diversão. Alto gasto calórico e condicionamento físico." },
            { name: "JUMP OFF", desc: "Aulas sobre minitrampolim. Combinação excitante de música e movimento, seguro e motivante." },
            { name: "RITMOS", desc: "Mix de exercícios aeróbicos com coreografias de axé, funk, salsa, e sertanejo." },
            { name: "PUMP OFF", desc: "Ginástica com pesos e barras, movimentos sincronizados com música para resistência muscular." },
        ]
    },
    {
        category: "Lutas & Artes Marciais",
        items: [
            { name: "JIU JITSU", desc: "Arte marcial que utiliza alavancas e torções. Ensina defesa pessoal, disciplina e define o corpo." },
            { name: "MUAY THAI", desc: "Boxe tailandês, a 'arte das oito armas'. Usa punhos, cotovelos, joelhos e pés. Intenso e eficiente." },
        ]
    },
    {
        category: "Força & Condicionamento",
        items: [
            { name: "MUSCULAÇÃO", desc: "Atividade versátil para emagrecer, hipertrofia ou reabilitação, com acompanhamento profissional." },
            { name: "FUNCIONAL", desc: "Exercícios dinâmicos que trabalham o corpo todo, melhorando força, agilidade e coordenação." },
        ]
    }
];

export default function Modalities() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
            <Header />
            <div className="pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-5xl md:text-7xl font-black italic mb-8 animate-in fade-in slide-in-from-bottom-5 duration-700">NOSSAS <span className="text-red-600">MODALIDADES</span></h1>
                <div className="w-24 h-2 bg-red-600 mb-16" />

                <div className="space-y-24">
                    {modalities.map((cat, i) => (
                        <div key={i} className="animate-in fade-in slide-in-from-bottom-5 duration-700" style={{ animationDelay: `${i * 200}ms` }}>
                            <h2 className="text-3xl font-bold mb-8 flex items-center gap-4 text-gray-200">
                                <span className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-sm font-black text-black">{i + 1}</span>
                                {cat.category}
                            </h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {cat.items.map((mod, j) => (
                                    <div key={j} className="bg-zinc-900 border border-white/10 p-8 rounded-3xl hover:bg-zinc-800 transition-all hover:border-red-600/30 group">
                                        <h3 className="text-2xl font-black italic mb-4 text-white group-hover:text-red-500 transition-colors">{mod.name}</h3>
                                        <p className="text-gray-400 mb-8 leading-relaxed h-20">{mod.desc}</p>
                                        <Button variant="outline" className="w-full border-white/10 hover:border-red-600 hover:text-red-500">Ver Horários</Button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    )
}
