import Link from "next/link";
import { Button } from "./Button";

export function Header() {
    return (
        <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/80 backdrop-blur-md">
            <div className="container mx-auto flex h-24 items-center justify-between px-6">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="text-3xl font-black tracking-tighter text-white italic group-hover:scale-105 transition-transform">
                        ACADEMIA <span className="text-red-600">OFF</span>
                    </div>
                </Link>
                <nav className="hidden lg:flex items-center gap-10">
                    {[
                        ["SOBRE NÓS", "/sobre-nos"],
                        ["ESTRUTURA", "/estrutura"],
                        ["MODALIDADES", "/modalidades"],
                        ["HORÁRIOS", "/horarios"],
                        ["CONTATO", "/contato"],
                    ].map(([label, href]) => (
                        <Link
                            key={href}
                            href={href}
                            className="text-sm font-bold text-gray-400 hover:text-white transition-colors tracking-wide relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-red-600 after:transition-all hover:after:w-full"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
                <div className="flex items-center gap-4">
                    <Button variant="primary" className="hidden sm:flex">
                        MATRICULE-SE
                    </Button>
                </div>
            </div>
        </header>
    );
}
