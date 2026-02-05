import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";

export default function About() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
            <Header />
            <div className="pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-5xl md:text-7xl font-black italic mb-8 animate-in fade-in slide-in-from-bottom-5 duration-700">NOSSA <span className="text-red-600">HISTÓRIA</span></h1>
                <div className="w-24 h-2 bg-red-600 mb-16" />

                <div className="grid md:grid-cols-2 gap-16 items-start mb-20">
                    <div className="space-y-8 text-gray-300 text-lg leading-relaxed animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
                        <p>
                            A <span className="text-white font-bold">OFF Academia</span> foi criada em agosto de 2012 pela família Oguido,
                            um nome que é sinônimo de tradição e excelência em esportes e lutas em Londrina.
                        </p>
                        <p>
                            Nossa história, porém, começa muito antes. O pai, <span className="text-white font-bold">Sensei Frank Oguido</span>, fundador da lendária
                            Oguido Dojo, trouxe o Karatê para a região em 1975. Desde então, tem formado grandes mestres
                            e excelentes atletas, incluindo seus próprios filhos. Seu grande sonho sempre foi ver o Karatê nas Olimpíadas.
                        </p>
                        <div className="p-6 bg-zinc-900/50 border-l-4 border-red-600 italic text-white rounded-r-lg">
                            "Dando continuidade ao projeto, criamos uma academia moderna, unindo a tradição das artes marciais
                            com a inovação do fitness e musculação."
                        </div>
                        <p>
                            Após 45 anos, o sonho olímpico se realizou! A OFF tem orgulho de ter o Sensei <span className="text-white font-bold">Marcelo Oguido</span> como técnico da seleção brasileira
                            e o atleta <span className="text-white font-bold">Vinícius Figueira</span>, que garantiu vaga histórico nas Olimpíadas de Tóquio.
                        </p>
                        <p>
                            Hoje, com aproximadamente 1.000m² de estrutura, oferecemos um ambiente familiar, seguro e altamente profissional.
                            Aqui, cada aluno é tratado com respeito e seriedade para conquistar seus objetivos.
                        </p>
                    </div>

                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
                        <div className="relative h-[400px] bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 group">
                            {/* Placeholder image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2669&auto=format&fit=crop')" }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-6 left-6">
                                <span className="text-red-500 font-bold uppercase text-xs tracking-wider">Tradição</span>
                                <h3 className="text-2xl font-bold italic">Família Oguido</h3>
                            </div>
                        </div>

                        <div className="relative h-[300px] bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 group">
                            {/* Placeholder image for Vinicius/Olympics */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2072&auto=format&fit=crop')" }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-6 left-6">
                                <span className="text-red-500 font-bold uppercase text-xs tracking-wider">Conquista</span>
                                <h3 className="text-2xl font-bold italic">Rumo a Tóquio</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}
