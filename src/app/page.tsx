import { Button } from "@/components/ui/Button";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { Dumbbell, Users, Trophy, Flame, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Fallback pattern if image doesn't load */}
          <div className="absolute inset-0 bg-neutral-900 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />

          {/* Using Unsplash Image as placeholder - reliable source */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80 mix-blend-normal"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=2070&auto=format&fit=crop')" }}
          />
          <div className="absolute inset-0 bg-black/60" /> {/* Darkening layer */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        <div className="container relative z-10 px-6 text-center pt-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span className="text-sm font-medium text-gray-300">A melhor estrutura de Londrina</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black italic tracking-tighter mb-6 animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-100">
            DESPERTE SEU <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">POTENCIAL</span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-200">
            Muito mais que uma academia. Um centro de treinamento de alta performance para quem busca resultados reais.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-300">
            <Link href="/modalidades">
              <Button className="w-full sm:w-auto text-lg h-14 shadow-red-900/40 shadow-2xl">Conhecer Modalidades</Button>
            </Link>
            <Link href="/contato">
              <Button variant="outline" className="w-full sm:w-auto text-lg h-14 backdrop-blur-sm">Agendar Visita</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Intro */}
      <section className="py-20 border-b border-white/5 bg-zinc-950/50 backdrop-blur-3xl relative -mt-20 z-20 mx-4 md:mx-auto md:max-w-7xl rounded-2xl border border-white/10 shadow-2xl shadow-black">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x divide-white/5">
            {[
              { label: "Metros Quadrados", value: "1000+", icon: <Dumbbell className="w-8 h-8 text-red-600 mx-auto mb-4" /> },
              { label: "Equipamentos", value: "High-Tech", icon: <Flame className="w-8 h-8 text-red-600 mx-auto mb-4" /> },
              { label: "Tradição", value: "Desde 1975", icon: <Trophy className="w-8 h-8 text-red-600 mx-auto mb-4" /> },
              { label: "Comunidade", value: "Família Off", icon: <Users className="w-8 h-8 text-red-600 mx-auto mb-4" /> },
            ].map((stat, i) => (
              <div key={i} className="p-4 group">
                <div className="transform group-hover:scale-110 transition-transform duration-300 ease-out">
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-black text-white mb-2">{stat.value}</div>
                <div className="text-xs sm:text-sm text-gray-400 uppercase tracking-widest font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-32 bg-black relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative dark">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="text-red-600 font-bold mb-2 tracking-widest uppercase text-sm">O que oferecemos</div>
              <h2 className="text-4xl md:text-5xl font-black italic">MODALIDADES <span className="text-white text-outline-red">PREMIUM</span></h2>
            </div>
            <p className="text-gray-400 max-w-md text-right md:text-left">
              Treinos específicos para cada objetivo. Das artes marciais à musculação de alta performance, tudo em um só lugar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group relative h-[450px] overflow-hidden rounded-3xl bg-zinc-900 border border-white/10 transition-all hover:border-red-600/30">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2670&auto=format&fit=crop')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <h3 className="text-3xl font-bold italic mb-2 uppercase translate-y-2 group-hover:translate-y-0 transition-transform">Musculação</h3>
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all">
                  <p className="text-gray-300 mb-6 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Equipamentos de última geração e acompanhamento personalizado para hipertrofia e definição.
                  </p>
                  <Button variant="outline" className="w-full border-red-600 text-red-500 hover:bg-red-600 hover:text-white">Saiba Mais</Button>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative h-[450px] overflow-hidden rounded-3xl bg-zinc-900 border border-white/10 transition-all hover:border-red-600/30">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2669&auto=format&fit=crop')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <h3 className="text-3xl font-bold italic mb-2 uppercase translate-y-2 group-hover:translate-y-0 transition-transform">Lutas</h3>
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all">
                  <p className="text-gray-300 mb-6 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Jiu Jitsu, Muay Thai e Karatê instruídos por mestres renomados e campeões.
                  </p>
                  <Button variant="outline" className="w-full border-red-600 text-red-500 hover:bg-red-600 hover:text-white">Saiba Mais</Button>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative h-[450px] overflow-hidden rounded-3xl bg-zinc-900 border border-white/10 transition-all hover:border-red-600/30">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2670&auto=format&fit=crop')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <h3 className="text-3xl font-bold italic mb-2 uppercase translate-y-2 group-hover:translate-y-0 transition-transform">Fitness</h3>
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all">
                  <p className="text-gray-300 mb-6 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Aulas dinâmicas de FitDance, Pump e Funcional para queimar calorias com energia.
                  </p>
                  <Button variant="outline" className="w-full border-red-600 text-red-500 hover:bg-red-600 hover:text-white">Saiba Mais</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/modalidades" className="inline-flex items-center gap-2 text-white font-bold hover:text-red-500 transition-colors border-b border-transparent hover:border-red-500 pb-1">
              VER GRADE COMPLETA <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-zinc-950/50 border-y border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-red-600/20 blur-3xl rounded-full" />
            <div
              className="relative aspect-square md:aspect-[4/5] bg-zinc-900 rounded-3xl overflow-hidden border border-white/10"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}
            />
            <div className="absolute -bottom-6 -right-6 w-2/3 aspect-video bg-zinc-800 rounded-xl border border-white/10 overflow-hidden shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2669&auto=format&fit=crop')" }}
              />
            </div>
          </div>
          <div>
            <h2 className="text-red-600 font-bold mb-2 tracking-widest uppercase text-sm">Nossa Essência</h2>
            <h3 className="text-4xl md:text-5xl font-black italic mb-6">TRADIÇÃO E <span className="text-white">INOVAÇÃO</span></h3>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              A OFF Academia une a tradição da família Oguido, pioneira nas artes marciais em Londrina desde 1975, com a mais moderna estrutura de musculação e fitness.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Aqui, formamos campeões dentro e fora do tatame. Nossa missão é oferecer um ambiente onde você possa superar seus limites com segurança e orientação profissional.
            </p>
            <Link href="/sobre-nos">
              <Button variant="outline" className="border-red-600 text-red-500 hover:bg-red-600 hover:text-white">Conheça Nossa História</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-32 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full max-h-[500px] bg-red-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black italic mb-4">PLANOS <span className="text-red-600">OFF</span></h2>
            <p className="text-gray-400 max-w-xl mx-auto">Escolha o plano ideal para o seu objetivo. Flexibilidade e vantagens exclusivas.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Monthly Plan */}
            <div className="bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-white/30 transition-all flex flex-col">
              <h3 className="text-xl font-bold text-gray-400 uppercase tracking-wider mb-4">Mensal</h3>
              <div className="text-4xl font-black text-white mb-2">R$ 150<span className="text-lg font-medium text-gray-500">/mês</span></div>
              <p className="text-gray-500 text-sm mb-8">Sem fidelidade. Cancele quando quiser.</p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-gray-300"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Acesso total à Musculação</li>
                <li className="flex items-center gap-3 text-gray-300"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Aulas de Ginástica</li>
                <li className="flex items-center gap-3 text-gray-300"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Avaliação Física Inicial</li>
              </ul>
              <Button variant="outline" className="w-full">Começar Agora</Button>
            </div>

            {/* Annual Plan */}
            <div className="bg-gradient-to-b from-zinc-800 to-zinc-900 border border-red-600/50 rounded-3xl p-8 relative transform md:-translate-y-4 shadow-2xl shadow-red-900/20 flex flex-col">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-b-lg uppercase tracking-wider">Mais Popular</div>
              <h3 className="text-xl font-bold text-red-500 uppercase tracking-wider mb-4">Anual</h3>
              <div className="text-5xl font-black text-white mb-2">R$ 99<span className="text-lg font-medium text-gray-500">/mês</span></div>
              <p className="text-gray-500 text-sm mb-8">Cobrado anualmente. Maior economia.</p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-white font-medium"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Acesso Ilimitado Total</li>
                <li className="flex items-center gap-3 text-white font-medium"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Todas as Modalidades (Lutas)</li>
                <li className="flex items-center gap-3 text-white font-medium"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Avaliações Periódicas</li>
                <li className="flex items-center gap-3 text-white font-medium"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Camiseta Exclusiva OFF</li>
              </ul>
              <Button className="w-full shadow-red-900/50 shadow-lg">Garantir Oferta</Button>
            </div>

            {/* Semester Plan */}
            <div className="bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-white/30 transition-all flex flex-col">
              <h3 className="text-xl font-bold text-gray-400 uppercase tracking-wider mb-4">Semestral</h3>
              <div className="text-4xl font-black text-white mb-2">R$ 130<span className="text-lg font-medium text-gray-500">/mês</span></div>
              <p className="text-gray-500 text-sm mb-8">Compromisso de 6 meses.</p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-gray-300"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Acesso total à Musculação</li>
                <li className="flex items-center gap-3 text-gray-300"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Aulas de Luta (2x sem)</li>
                <li className="flex items-center gap-3 text-gray-300"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /> Avaliação Física Inicial</li>
              </ul>
              <Button variant="outline" className="w-full">Começar Agora</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white text-black overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-black italic mb-16 text-center">ELITE <span className="text-red-600">SQUAD</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Carlos Eduardo", role: "Atleta de Jiu Jitsu", text: "A estrutura da OFF é incomparável. Tive uma evolução absurda no meu jogo de chão graças aos mestres da casa.", img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=2080&auto=format&fit=crop" },
              { name: "Fernanda Silva", role: "Aluna há 3 anos", text: "Mais que uma academia, é uma família. O ambiente é acolhedor e os professores realmente se importam com seu resultado.", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2776&auto=format&fit=crop" },
              { name: "Roberto Mendes", role: "Fisiculturista", text: "Equipamentos de ponta e pesos livres de qualidade. É o único lugar em Londrina onde consigo treinar sério para competição.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2787&auto=format&fit=crop" }
            ].map((test, i) => (
              <div key={i} className="bg-gray-100 p-8 rounded-3xl relative">
                <div className="absolute -top-6 left-8 w-12 h-12 bg-red-600 text-white flex items-center justify-center font-black text-2xl rounded-full">“</div>
                <p className="text-gray-700 italic mb-6 pt-4 font-medium leading-relaxed">
                  {test.text}
                </p>
                <div className="flex items-center gap-4 border-t border-gray-200 pt-6">
                  <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden">
                    <div
                      className="w-full h-full bg-cover bg-center"
                      style={{ backgroundImage: `url('${test.img}')` }}
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-black">{test.name}</h4>
                    <span className="text-xs text-gray-500 uppercase tracking-widest">{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-zinc-950 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black italic mb-12 text-center">DÚVIDAS <span className="text-red-600">FREQUENTES</span></h2>

          <div className="space-y-4">
            {[
              { q: "Quais são as formas de pagamento?", a: "Aceitamos cartões de crédito, débito, pix e dinheiro. Nos planos anuais, oferecemos parcelamento em até 12x sem juros no cartão." },
              { q: "A academia abre aos feriados?", a: "Sim, funcionamos em horários especiais nos feriados. Geralmente das 09:00 às 13:00. Avisamos com antecedência em nossas redes sociais." },
              { q: "Posso fazer uma aula experimental?", a: "Com certeza! Oferecemos um Free Pass de 1 dia para você conhecer nossa estrutura e modalidades. Basta agendar na recepção ou pelo WhatsApp." },
              { q: "Existe estacionamento no local?", a: "Sim, contamos com estacionamento conveniado próximo à academia para maior conforto e segurança dos nossos alunos." }
            ].map((faq, i) => (
              <div key={i} className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/20 transition-all">
                <h3 className="font-bold text-lg text-white mb-2">{faq.q}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2675&auto=format&fit=crop')" }}
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/60 z-0" /> {/* Darkening layer */}
        <div className="absolute inset-0 bg-red-900/10 z-0 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-0" />

        <div className="container mx-auto px-6 relative z-10 flex flex-col items-start max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-black italic mb-6">COMECE SUA <br /><span className="text-red-600">JORNADA HOJE</span></h2>
          <p className="text-xl text-gray-300 mb-8 max-w-xl">
            Não espere mais para conquistar o corpo e a saúde que você merece. Venha fazer uma aula experimental gratuita.
          </p>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-24 bg-zinc-950 border-t border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black italic mb-16 text-center">ÚLTIMAS <span className="text-red-600">NOTÍCIAS</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "VINICIUS FIGUEIRA FALA SOBRE A MEDALHA DE PRATA NO MUNDIAL DE CARATÊ 2018",
                desc: "Saiba mais sobre a conquista histórica do atleta londrinense no cenário mundial.",
                img: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2000&auto=format&fit=crop"
              },
              {
                title: "TREINADOR LONDRINENSE É CONVOCADO PARA SELEÇÃO",
                desc: "O técnico londrinense Marcelo Oguido foi convocado pela Confederação Brasileira de Karatê para integrar a comissão técnica.",
                img: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2669&auto=format&fit=crop"
              },
              {
                title: "MARCELO OGUIDO AJUDA EM PROVA DE RESISTÊNCIA",
                desc: "Marcelo é técnico da seleção brasileira. Clique Aqui Para ver o vídeo Completo sobre o desafio.",
                img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
              }
            ].map((post, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="overflow-hidden rounded-2xl mb-6 border border-white/10">
                  <div
                    className="h-64 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url('${post.img}')` }}
                  />
                </div>
                <h3 className="text-xl font-bold italic mb-3 group-hover:text-red-600 transition-colors leading-tight uppercase">{post.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">{post.desc}</p>
                <span className="text-red-600 font-bold text-sm tracking-widest border-b border-red-600/30 pb-1">LEIA MAIS</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/noticias">
              <Button variant="outline" className="border-white/10 text-white hover:border-red-600">VER TODAS AS NOTÍCIAS</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-black text-3xl font-black italic mb-2 uppercase">Parceiros</h2>
          <p className="text-red-600 font-bold text-xl mb-12 uppercase tracking-wider">Descontos Exclusivos</p>

          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex flex-col items-center gap-2">
              <div className="h-24 w-48 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                <span className="font-black text-2xl text-yellow-500 italic">vitapoint</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-24 w-48 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                <span className="font-black text-2xl text-blue-800">Colégio Londrinense</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-24 w-48 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                <span className="font-black text-3xl text-orange-600">UniFil</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-24 w-48 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                <span className="font-black text-2xl text-black lowercase tracking-tighter">alto giro</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
