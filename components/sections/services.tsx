"use client";

import { Section, FadeIn } from "@/components/ui/section";
import { keyframes } from "framer-motion";
import { Home, Building2, Hammer, HardHat, ArrowRight } from "lucide-react";

const services = [
    {
        icon: Home,
        title: "Konut Projeleri",
        description: "Modern yaşamın tüm ihtiyaçlarını karşılayan, estetik ve fonksiyonel yaşam alanları.",
    },
    {
        icon: Building2,
        title: "Ticari Yapılar",
        description: "İş dünyasının dinamiklerine uygun, prestijli ofisler, plazalar ve alışveriş merkezleri.",
    },
    {
        icon: Hammer,
        title: "Kentsel Dönüşüm",
        description: "Şehirlerin silüetini yenileyen, depreme dayanıklı ve güvenli dönüşüm projeleri.",
    },
    {
        icon: HardHat,
        title: "Anahtar Teslim İnşaat",
        description: "Proje tasarımından iskan alımına kadar tüm süreçlerin profesyonel yönetimi.",
    },
];

export function Services() {
    return (
        <Section id="services" className="bg-secondary/50">
            <div className="text-center max-w-3xl mx-auto mb-20">
                <FadeIn>
                    <h2 className="text-primary text-sm font-bold tracking-widest uppercase mb-4">Hizmetlerimiz</h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">Mükemmeliyet Odaklı Yaklaşım</h3>
                    <p className="text-muted-foreground text-lg">
                        Sektördeki deneyimimizi yenilikçi teknolojilerle birleştirerek, her alanda üstün hizmet sunuyoruz.
                    </p>
                </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {services.map((service, index) => (
                    <FadeIn key={index} delay={index * 0.1} className="group">
                        <div className="h-full p-8 border border-white/5 bg-background hover:bg-white/5 transition-all duration-500 hover:border-primary/30 rounded-sm relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-500 ease-in-out" />

                            <service.icon className="w-10 h-10 text-white group-hover:text-primary transition-colors duration-300 mb-6" />

                            <h4 className="text-xl font-serif font-medium text-white mb-4">{service.title}</h4>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-6 group-hover:text-white/80 transition-colors">
                                {service.description}
                            </p>

                            <div className="flex items-center text-primary text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                İncele <ArrowRight className="ml-2 w-3 h-3" />
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}
