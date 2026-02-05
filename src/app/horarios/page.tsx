import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { Button } from "@/components/ui/Button";

const schedule = [
    { time: "06:00 - 12:00", mon: "Musculação", tue: "Musculação", wed: "Musculação", thu: "Musculação", fri: "Musculação", sat: "Livre (09:00)" },
    { time: "07:00", mon: "-", tue: "Funcional", wed: "-", thu: "Funcional", fri: "-", sat: "-" },
    { time: "18:00", mon: "Muay Thai", tue: "-", wed: "Muay Thai", thu: "-", fri: "Muay Thai", sat: "-" },
    { time: "18:30", mon: "-", tue: "Jiu Jitsu (Kids)", wed: "-", thu: "Jiu Jitsu (Kids)", fri: "-", sat: "-" },
    { time: "19:00", mon: "FitDance", tue: "Pump Off", wed: "FitDance", thu: "Pump Off", fri: "Ritmos", sat: "-" },
    { time: "19:30", mon: "Jiu Jitsu", tue: "Muay Thai", wed: "Jiu Jitsu", thu: "Muay Thai", fri: "-", sat: "-" },
    { time: "20:30", mon: "-", tue: "Boxe", wed: "-", thu: "Boxe", fri: "-", sat: "-" },
];

export default function Schedule() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
            <Header />
            <div className="pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-5xl md:text-7xl font-black italic mb-8 animate-in fade-in slide-in-from-bottom-5 duration-700">HORÁRIOS DE <span className="text-red-600">TREINO</span></h1>
                <div className="w-24 h-2 bg-red-600 mb-16" />

                <div className="overflow-x-auto bg-zinc-900 rounded-3xl border border-white/10 p-4 md:p-8 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100 shadow-2xl">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="p-4 text-red-600 font-bold uppercase text-sm tracking-wider w-32">Horário</th>
                                <th className="p-4 font-bold uppercase text-sm tracking-wider">Segunda</th>
                                <th className="p-4 font-bold uppercase text-sm tracking-wider">Terça</th>
                                <th className="p-4 font-bold uppercase text-sm tracking-wider">Quarta</th>
                                <th className="p-4 font-bold uppercase text-sm tracking-wider">Quinta</th>
                                <th className="p-4 font-bold uppercase text-sm tracking-wider">Sexta</th>
                                <th className="p-4 font-bold uppercase text-sm tracking-wider text-gray-500">Sábado</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {schedule.map((row, i) => (
                                <tr key={i} className="hover:bg-white/5 transition-colors">
                                    <td className="p-4 font-bold text-red-500 whitespace-nowrap">{row.time}</td>
                                    <td className="p-4 text-gray-300 font-medium">{row.mon !== "-" ? row.mon : <span className="text-white/10">-</span>}</td>
                                    <td className="p-4 text-gray-300 font-medium">{row.tue !== "-" ? row.tue : <span className="text-white/10">-</span>}</td>
                                    <td className="p-4 text-gray-300 font-medium">{row.wed !== "-" ? row.wed : <span className="text-white/10">-</span>}</td>
                                    <td className="p-4 text-gray-300 font-medium">{row.thu !== "-" ? row.thu : <span className="text-white/10">-</span>}</td>
                                    <td className="p-4 text-gray-300 font-medium">{row.fri !== "-" ? row.fri : <span className="text-white/10">-</span>}</td>
                                    <td className="p-4 text-gray-500 font-medium">{row.sat !== "-" ? row.sat : <span className="text-white/10">-</span>}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-8 text-center text-gray-400 text-sm">
                    * Grade sujeita a alterações sem aviso prévio. Consulte a recepção para mais detalhes.
                </div>

                <div className="mt-12 flex justify-center">
                    <Button className="h-14 px-8 text-lg hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]">BAIXAR GRADE COMPLETA (PDF)</Button>
                </div>
            </div>
            <Footer />
        </div>
    )
}
