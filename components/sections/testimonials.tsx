"use client";

import { Section, FadeIn } from "@/components/ui/section";
import { Quote } from "lucide-react";

const testimonials = [
    {
        text: "Esta Yapı ile çalışmak, hayalimizdeki evi gerçeğe dönüştürme yolculuğunda verdiğimiz en doğru karardı. Profesyonellikleri ve detaylara verdikleri önem etkileyici.",
        author: "Ahmet Yılmaz",
        role: "Yatırımcı"
    },
    {
        text: "Kentsel dönüşüm sürecindeki şeffaf yaklaşımları ve zamanında teslimatları sayesinde tüm süreç sorunsuz ilerledi. Güvenilirliğin adresi.",
        author: "Ayşe Kaya",
        role: "Arsa Sahibi"
    },
    {
        text: "Ofis projemizde gösterdikleri üstün performans ve modern mimari anlayışıyla, şirketimizin prestijine büyük katkı sağladılar.",
        author: "Mehmet Demir",
        role: "CEO, Tech Corp"
    }
];

export function Testimonials() {
    return (
        <Section className="bg-background pt-0">
            <FadeIn className="text-center mb-16">
                <h2 className="text-primary text-sm font-bold tracking-widest uppercase mb-4">Referanslar</h2>
                <h3 className="text-4xl font-serif text-white">Müşterilerimiz Ne Diyor?</h3>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((t, i) => (
                    <FadeIn key={i} delay={i * 0.1} className="bg-secondary/20 p-8 border border-white/5 relative">
                        <Quote className="text-primary/20 w-12 h-12 absolute top-6 left-6 -z-10" />
                        <p className="text-muted-foreground text-lg italic mb-6 leading-relaxed">"{t.text}"</p>
                        <div>
                            <h4 className="text-white font-serif text-lg">{t.author}</h4>
                            <span className="text-primary text-xs uppercase tracking-wider">{t.role}</span>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}
