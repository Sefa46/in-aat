"use client";

import { Section, FadeIn } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const projects = [
    {
        id: 1,
        title: "Vadi Konakları",
        category: "Lüks Konut",
        location: "İstanbul, Kemerburgaz",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop",
        size: "large" // Span 2 cols
    },
    {
        id: 2,
        title: "Skyline Plaza",
        category: "Ticari Ofis",
        location: "İstanbul, Maslak",
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2670&auto=format&fit=crop",
        size: "small"
    },
    {
        id: 3,
        title: "Marine Loft",
        category: "Karma Proje",
        location: "Bodrum, Muğla",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2670&auto=format&fit=crop",
        size: "small"
    },
    {
        id: 4,
        title: "Forest Hills",
        category: "Villa",
        location: "İstanbul, Zekeriyaköy",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop",
        size: "medium"
    },
];

export function Projects() {
    return (
        <Section id="projects" className="bg-background">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                <FadeIn className="max-w-2xl">
                    <h2 className="text-primary text-sm font-bold tracking-widest uppercase mb-4">Projelerimiz</h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">İmza Attığımız Eserler</h3>
                    <p className="text-muted-foreground text-lg">
                        Fonksiyonelliği estetikle buluşturan, şehrin dokusuna değer katan projelerimizi keşfedin.
                    </p>
                </FadeIn>
                <FadeIn delay={0.2} className="hidden md:block">
                    <Button variant="outline">Tüm Projeler</Button>
                </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
                {projects.map((project, index) => (
                    <FadeIn
                        key={project.id}
                        delay={index * 0.1}
                        className={`relative group overflow-hidden bg-muted ${project.size === 'large' ? 'lg:col-span-2' : ''
                            }`}
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: `url(${project.image})` }}
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500" />

                        <div className="absolute inset-0 p-8 flex flex-col justify-end items-start opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2">{project.category}</span>
                            <h4 className="text-3xl font-serif text-white mb-2">{project.title}</h4>
                            <p className="text-white/80 text-sm mb-6">{project.location}</p>
                            <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                                Projeyi İncele
                            </Button>
                        </div>

                        {/* Always visible title for mobile/when not hovered (optional, keeping clean for now) */}
                        <div className="absolute top-8 left-8 text-white z-10 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                            <span className="text-xs font-bold uppercase tracking-widest block text-primary">{project.category}</span>
                            <span className="text-xl font-serif block">{project.title}</span>
                        </div>
                    </FadeIn>
                ))}
            </div>

            <div className="mt-8 md:hidden text-center">
                <Button variant="outline" className="w-full">Tüm Projeler</Button>
            </div>
        </Section>
    );
}
