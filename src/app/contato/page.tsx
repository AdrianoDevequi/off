import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { Button } from "@/components/ui/Button";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

export default function Contact() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
            <Header />
            <div className="pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-5xl md:text-7xl font-black italic mb-8 animate-in fade-in slide-in-from-bottom-5 duration-700">FALE <span className="text-red-600">CONOSCO</span></h1>
                <div className="w-24 h-2 bg-red-600 mb-16" />

                <div className="grid lg:grid-cols-2 gap-16">
                    <div className="space-y-12 animate-in fade-in slide-in-from-left-5 duration-700 delay-100">
                        <div className="group">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white group-hover:text-red-500 transition-colors">
                                <MapPin className="text-red-600" /> Localização
                            </h3>
                            <p className="text-gray-300 text-lg leading-relaxed pl-9 border-l border-white/10 ml-2.5">
                                Rua Belo Horizonte, 900<br />
                                Centro, Londrina - PR<br />
                                CEP: 86020-060
                            </p>
                        </div>
                        <div className="group">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white group-hover:text-red-500 transition-colors">
                                <Phone className="text-red-600" /> Telefones
                            </h3>
                            <div className="pl-9 border-l border-white/10 ml-2.5 space-y-2">
                                <p className="text-gray-300 text-lg">(43) 3027-5100</p>
                                <p className="text-gray-300 text-lg flex items-center gap-2">
                                    (43) 99979-0205 <span className="text-green-500 text-sm font-bold ml-2">WhatsApp</span>
                                </p>
                            </div>
                        </div>
                        <div className="group">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white group-hover:text-red-500 transition-colors">
                                <Clock className="text-red-600" /> Horário de Funcionamento
                            </h3>
                            <div className="pl-9 border-l border-white/10 ml-2.5 space-y-2">
                                <p className="text-gray-300 text-lg flex justify-between max-w-xs"><span>Segunda à Sexta</span> <span>06:00 - 23:00</span></p>
                                <p className="text-gray-300 text-lg flex justify-between max-w-xs"><span>Sábado</span> <span>09:00 - 15:00</span></p>
                                <p className="text-gray-300 text-lg flex justify-between max-w-xs text-red-500"><span>Domingo</span> <span>Fechado</span></p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-zinc-900/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-white/10 h-min animate-in fade-in slide-in-from-right-5 duration-700 delay-200">
                        <h3 className="text-3xl font-bold mb-8 italic">Envie uma Mensagem</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 uppercase">Nome</label>
                                    <input type="text" className="bg-black/50 border border-white/10 rounded-xl p-4 text-white w-full focus:border-red-600 outline-none transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 uppercase">Telefone</label>
                                    <input type="text" className="bg-black/50 border border-white/10 rounded-xl p-4 text-white w-full focus:border-red-600 outline-none transition-colors" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-500 uppercase">Email</label>
                                <input type="email" className="bg-black/50 border border-white/10 rounded-xl p-4 text-white w-full focus:border-red-600 outline-none transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-500 uppercase">Mensagem</label>
                                <textarea rows={5} className="bg-black/50 border border-white/10 rounded-xl p-4 text-white w-full focus:border-red-600 outline-none transition-colors resize-none" />
                            </div>
                            <Button className="w-full text-lg h-14 shadow-red-900/20 shadow-lg">ENVIAR MENSAGEM</Button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}
