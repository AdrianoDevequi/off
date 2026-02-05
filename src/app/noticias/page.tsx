import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { Button } from "@/components/ui/Button";

const posts = [
    {
        title: "VINICIUS FIGUEIRA FALA SOBRE A MEDALHA DE PRATA NO MUNDIAL DE CARATÊ 2018",
        desc: "Saiba mais sobre a conquista histórica do atleta londrinense no cenário mundial. Detalhes sobre a preparação, as lutas e o sentimento de subir ao pódio representando o Brasil.",
        date: "12 NOV 2018",
        img: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2000&auto=format&fit=crop"
    },
    {
        title: "TREINADOR LONDRINENSE É CONVOCADO PARA SELEÇÃO",
        desc: "O técnico londrinense Marcelo Oguido foi convocado pela Confederação Brasileira de Karatê para integrar a comissão técnica do Brasil no Campeonato Sul-Americano de Karatê, que ocorre entre 26 de junho.",
        date: "20 JUN 2018",
        img: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2669&auto=format&fit=crop"
    },
    {
        title: "MARCELO OGUIDO AJUDA EM PROVA DE RESISTÊNCIA",
        desc: "Marcelo é técnico da seleção brasileira. Clique Aqui Para ver o vídeo Completo sobre o desafio que testou os limites físicos e mentais dos participantes.",
        date: "05 MAI 2018",
        img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
    },
    // Duplicating for grid effect
    {
        title: "NOVA ESTRUTURA DE MUSCULAÇÃO INAUGURADA",
        desc: "Academia Off apresenta seus novos equipamentos importados para melhor atender seus alunos. Venha conferir as novidades.",
        date: "15 JAN 2019",
        img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "AULAS DE MUAY THAI COM MESTRE RENOMADO",
        desc: "Inscrições abertas para as novas turmas de Muay Thai. Aprenda técnicas avançadas e melhore seu condicionamento físico.",
        date: "01 FEV 2019",
        img: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2669&auto=format&fit=crop"
    },
    {
        title: "EVENTO BENEFICENTE REÚNE ALUNOS E PROFESSORES",
        desc: "Aulão especial arrecada alimentos para instituições de caridade de Londrina. Participe dessa corrente do bem.",
        date: "10 MAR 2019",
        img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2675&auto=format&fit=crop"
    }
];

export default function Noticias() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
            <Header />
            <div className="pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-5xl md:text-7xl font-black italic mb-8 animate-in fade-in slide-in-from-bottom-5 duration-700">NOTÍCIAS <span className="text-red-600">OFF</span></h1>
                <div className="w-24 h-2 bg-red-600 mb-6" />
                <p className="text-xl text-gray-400 mb-16 max-w-2xl">
                    Fique por dentro de tudo o que acontece na academia, eventos, dicas de treino e conquistas dos nossos atletas.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, i) => (
                        <div key={i} className="group cursor-pointer bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-red-600/50 transition-all hover:shadow-2xl hover:shadow-red-900/20 flex flex-col">
                            <div className="relative h-64 overflow-hidden">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url('${post.img}')` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                            </div>

                            <div className="p-8 flex-1 flex flex-col">
                                <span className="text-xs font-bold text-red-600 tracking-widest mb-3">{post.date}</span>
                                <h3 className="text-xl font-bold italic mb-4 group-hover:text-red-500 transition-colors uppercase leading-tight">
                                    {post.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                                    {post.desc}
                                </p>
                                <Button variant="outline" className="w-full mt-auto group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600">Ler Matéria Completa</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    )
}
