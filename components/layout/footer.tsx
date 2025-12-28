import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="text-3xl font-serif font-bold tracking-tighter text-white">
                            ESTA<span className="text-primary">YAPI</span>
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                            Lüks konut ve ticari projelerde güven, kalite ve estetiğin adresi. Türkiye'nin geleceğini inşa ediyoruz.
                        </p>
                        <div className="flex space-x-4">
                            {[Instagram, Linkedin, Twitter, Facebook].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all duration-300">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Column 1 */}
                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Kurumsal</h4>
                        <ul className="space-y-4">
                            {["Hakkımızda", "Yönetim Kurulu", "Kariyer", "Sürdürülebilirlik", "Basın Odası"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-white/60 hover:text-primary transition-colors text-sm">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Links Column 2 */}
                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Hizmetler</h4>
                        <ul className="space-y-4">
                            {["Konut Projeleri", "Ticari Yapılar", "Kentsel Dönüşüm", "Proje Yönetimi", "Danışmanlık"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-white/60 hover:text-primary transition-colors text-sm">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">İletişim</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-4 text-white/60 text-sm">
                                <MapPin className="text-primary mt-1 shrink-0" size={18} />
                                <span>Maslak, Büyükdere Cd. No:123<br />Sarıyer/İstanbul</span>
                            </li>
                            <li className="flex items-center space-x-4 text-white/60 text-sm">
                                <Phone className="text-primary shrink-0" size={18} />
                                <span>+90 (212) 345 67 89</span>
                            </li>
                            <li className="flex items-center space-x-4 text-white/60 text-sm">
                                <Mail className="text-primary shrink-0" size={18} />
                                <span>info@estayapi.com.tr</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
                    <p>&copy; {new Date().getFullYear()} ESTA YAPI. Tüm hakları saklıdır.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white">Gizlilik Politikası</Link>
                        <Link href="#" className="hover:text-white">Kullanım Şartları</Link>
                        <Link href="#" className="hover:text-white">KVKK</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
