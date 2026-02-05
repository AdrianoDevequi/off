import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";

const items = [
    {
        title: "SALA DE MUSCULAÇÃO",
        desc: "Sala ampla, climatizada, com som ambiente e aparelhos de última geração para seu treino de força e hipertrofia.",
        img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2670&auto=format&fit=crop"
    },
    {
        title: "SALA DE LUTAS",
        desc: "Espaço dedicado com tatame EVA de alta densidade, sacos de pancada e material de apoio completo. Climatizada.",
        img: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2669&auto=format&fit=crop"
    },
    {
        title: "SALA DE ATIVIDADES",
        desc: "ambiente versátil com som, jogo de luzes e equipamentos para aulas de Ginástica, Dança e Funcional.",
        img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2670&auto=format&fit=crop"
    },
    {
        title: "RECEPÇÃO",
        desc: "Local aconchegante e sofisticado para recebê-lo com todo conforto.",
        img: "https://plus.unsplash.com/premium_photo-1661963212517-830bbb7d76fc?q=80&w=2886&auto=format&fit=crop"
    },
    {
        title: "AVALIAÇÃO FÍSICA",
        desc: "Sala privativa projetada para avaliação física, nutricional e fisioterapêutica.",
        img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "ESPAÇO GOURMET",
        desc: "Área de convivência e alimentação saudável para o seu pré e pós treino.",
        img: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?q=80&w=2694&auto=format&fit=crop"
    },
];

export default function Structure() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
            <Header />
            <div className="pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-5xl md:text-7xl font-black italic mb-8 animate-in fade-in slide-in-from-bottom-5 duration-700">NOSSA <span className="text-red-600">ESTRUTURA</span></h1>
                <div className="w-24 h-2 bg-red-600 mb-6" />
                <p className="text-xl text-gray-400 mb-16 max-w-2xl">
                    Conheça os espaços projetados para oferecer a melhor experiência de treino em Londrina.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item, i) => (
                        <div key={i} className="group relative h-80 bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 hover:border-red-600/50 transition-all hover:shadow-2xl hover:shadow-red-900/20">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url('${item.img}')` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

                            <div className="absolute inset-0 p-8 flex flex-col justify-end transform transition-transform duration-500">
                                <h3 className="text-2xl font-black italic mb-2 uppercase translate-y-2 group-hover:translate-y-0 transition-transform">{item.title}</h3>
                                <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    )
}
