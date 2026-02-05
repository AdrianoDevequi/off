import Link from "next/link";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black py-16">
            <div className="container mx-auto px-6">
                <div className="grid gap-12 md:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-black italic text-white">ACADEMIA <span className="text-red-600">OFF</span></h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            O lugar certo para encontrar saúde e qualidade de vida. Família Oguido - Tradição e Excelência desde 1975.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Navegação</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/sobre-nos" className="hover:text-red-500 transition-colors">Nossa História</Link></li>
                            <li><Link href="/estrutura" className="hover:text-red-500 transition-colors">Estrutura</Link></li>
                            <li><Link href="/modalidades" className="hover:text-red-500 transition-colors">Modalidades</Link></li>
                            <li><Link href="/horarios" className="hover:text-red-500 transition-colors">Horários</Link></li>
                            <li><Link href="/politica-privacidade" className="hover:text-red-500 transition-colors">Política de Privacidade</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Contato</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-red-600 shrink-0" />
                                <span>(43) 3027-5100<br />(43) 99979-0205 (WhatsApp)</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-red-600 shrink-0" />
                                <span>Rua Belo Horizonte, 900<br />Londrina - PR</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-red-600 shrink-0" />
                                <span>contato@academiaoff.com.br</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Redes Sociais</h4>
                        <div className="flex gap-4">
                            <Link href="https://facebook.com/offacademia" className="p-3 rounded-full bg-zinc-900 border border-white/10 hover:bg-red-600 hover:border-red-600 transition-all text-white group">
                                <Facebook size={20} className="group-hover:scale-110 transition-transform" />
                            </Link>
                            <Link href="https://instagram.com/offacademia" className="p-3 rounded-full bg-zinc-900 border border-white/10 hover:bg-red-600 hover:border-red-600 transition-all text-white group">
                                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
                            </Link>
                            <Link href="https://youtube.com/channel/UCOuP8ljCJyo4S8Fvp3OTJxA" className="p-3 rounded-full bg-zinc-900 border border-white/10 hover:bg-red-600 hover:border-red-600 transition-all text-white group">
                                <Youtube size={20} className="group-hover:scale-110 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} Academia Off. Todos os direitos reservados.</p>
                    <p>Desenvolvido com tecnologia de ponta.</p>
                </div>
            </div>
        </footer>
    );
}
