"use client";

import { Section, FadeIn } from "@/components/ui/section";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

function Counter({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) {
    const [count, setCount] = useState(from);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (inView) {
            let startTime: number;
            let animationFrame: number;

            const step = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
                setCount(Math.floor(progress * (to - from) + from));

                if (progress < 1) {
                    animationFrame = requestAnimationFrame(step);
                }
            };

            animationFrame = requestAnimationFrame(step);
            return () => cancelAnimationFrame(animationFrame);
        }
    }, [inView, from, to, duration]);

    return <span ref={ref}>{count}</span>;
}

const stats = [
    { value: 40, suffix: "+", label: "Yıllık Deneyim" },
    { value: 150, suffix: "+", label: "Tamamlanan Proje" },
    { value: 500, suffix: "K+", label: "m² İnşaat Alanı" },
    { value: 100, suffix: "%", label: "Müşteri Memnuniyeti" },
];

export function WhyUs() {
    return (
        <Section id="why-us" className="bg-secondary relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <FadeIn>
                    <h2 className="text-primary text-sm font-bold tracking-widest uppercase mb-4">Neden Biz?</h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
                        Detaylarda Gizli <br />
                        <span className="text-white/60">Mükemmellik</span>
                    </h3>
                    <p className="text-muted-foreground text-lg mb-8">
                        Bizi diğerlerinden ayıran en önemli özellik, detaylara verdiğimiz önemdir.
                        Sadece bugünü değil, yarını da düşünerek, sürdürülebilir ve değer kazanan yapılar inşa ediyoruz.
                    </p>

                    <ul className="space-y-4 mb-8">
                        {["Uluslararası standartlarda mühendislik", "Şeffaf süreç yönetimi", "Yüksek yatırım değeri"].map((item, i) => (
                            <li key={i} className="flex items-center text-white/80">
                                <span className="w-2 h-2 bg-primary rounded-full mr-4" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </FadeIn>

                <div className="grid grid-cols-2 gap-8">
                    {stats.map((stat, index) => (
                        <FadeIn key={index} delay={index * 0.1} className="bg-background/50 backdrop-blur-sm p-8 border border-white/5 text-center">
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-mono">
                                <Counter from={0} to={stat.value} />{stat.suffix}
                            </div>
                            <div className="text-sm uppercase tracking-widest text-primary">{stat.label}</div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </Section>
    );
}
