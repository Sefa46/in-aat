"use client";

import { Section, FadeIn } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Award, Shield, Clock } from "lucide-react";

const features = [
    { icon: Shield, title: "Güven", description: "Yatırımlarınız firmamızın güçlü sermaye yapısı ile güvence altında." },
    { icon: Award, title: "Kalite", description: "En üst standartlarda malzeme ve 1. sınıf işçilik garantisi." },
    { icon: Clock, title: "Zamanında Teslim", description: "Projelerimizi söz verdiğimiz tarihte, eksiksiz teslim ediyoruz." },
];

export function About() {
    return (
        <Section id="about" className="bg-background">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Text Content */}
                <FadeIn>
                    <h2 className="text-primary text-sm font-bold tracking-widest uppercase mb-4">Hakkımızda</h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
                        Türkiye'nin Geleceğini <br />
                        <span className="text-white/60">40 Yıldır İnşa Ediyoruz</span>
                    </h3>
                    <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                        ESTA YAPI olarak, 1985'ten bu yana lüks konut, ticari yapılar ve kentsel dönüşüm projelerinde öncü bir rol üstleniyoruz.
                        Mühendislik temelli yaklaşımımız ve estetik kaygımızla, sadece bina değil, yaşam alanları üretiyoruz.
                    </p>
                    <p className="text-muted-foreground mb-8 leading-relaxed">
                        Her projemizde, modern mimarinin gerekliliklerini, yerel doku ve ihtiyaçlarla harmanlayarak,
                        sürdürülebilir ve değer kazanan yapılar ortaya koyuyoruz.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {features.map((feature, idx) => (
                            <div key={idx} className="flex flex-col space-y-2">
                                <feature.icon className="w-8 h-8 text-primary mb-2" />
                                <h4 className="text-white font-semibold">{feature.title}</h4>
                                <p className="text-xs text-muted-foreground">{feature.description}</p>
                            </div>
                        ))}
                    </div>

                    <Button variant="outline">Detaylı Bilgi</Button>
                </FadeIn>

                {/* Image Content */}
                <FadeIn delay={0.2} className="relative">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center" />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>
                    <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-secondary p-8 hidden md:flex flex-col justify-center border border-white/5 shadow-2xl">
                        <span className="text-6xl font-serif text-primary font-bold">40+</span>
                        <span className="text-white font-medium uppercase tracking-widest mt-2">Yıllık Tecrübe</span>
                    </div>
                </FadeIn>
            </div>
        </Section>
    );
}
