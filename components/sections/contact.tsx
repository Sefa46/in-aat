"use client";

import { Section, FadeIn } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export function Contact() {
    return (
        <Section id="contact" className="bg-background pb-0 mb-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/10 rounded-sm overflow-hidden">

                {/* Contact Form */}
                <div className="p-10 md:p-16 bg-secondary/30">
                    <FadeIn>
                        <h2 className="text-primary text-sm font-bold tracking-widest uppercase mb-4">İletişim</h2>
                        <h3 className="text-4xl font-serif text-white mb-8">Projenizi Konuşalım</h3>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input
                                    type="text"
                                    placeholder="Adınız Soyadınız"
                                    className="w-full bg-background border border-white/10 p-4 text-white focus:outline-none focus:border-primary transition-colors"
                                />
                                <input
                                    type="email"
                                    placeholder="E-posta Adresiniz"
                                    className="w-full bg-background border border-white/10 p-4 text-white focus:outline-none focus:border-primary transition-colors"
                                />
                            </div>
                            <input
                                type="tel"
                                placeholder="Telefon Numaranız"
                                className="w-full bg-background border border-white/10 p-4 text-white focus:outline-none focus:border-primary transition-colors"
                            />
                            <textarea
                                rows={4}
                                placeholder="Mesajınız"
                                className="w-full bg-background border border-white/10 p-4 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                            />
                            <Button size="lg" className="w-full">Gönder</Button>
                        </form>
                    </FadeIn>
                </div>

                {/* Info & Map */}
                <div className="relative min-h-[400px] lg:min-h-full">
                    {/* Placeholder Map Image/Iframe would go here. Using a dark placeholder for now. */}
                    <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center">
                        <div className="text-center p-8">
                            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                            <p className="text-white/60 mb-2">Maslak, Büyükdere Cd. No:123</p>
                            <p className="text-white font-serif text-xl">Sarıyer, İstanbul</p>
                        </div>
                    </div>

                    {/* Overlay Info */}
                    <div className="absolute bottom-0 left-0 right-0 bg-background/90 backdrop-blur p-8 grid grid-cols-2 gap-4 border-t border-white/10">
                        <div className="flex items-center space-x-3">
                            <Phone className="text-primary w-5 h-5" />
                            <span className="text-white text-sm">+90 (212) 345 67 89</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <Mail className="text-primary w-5 h-5" />
                            <span className="text-white text-sm">info@estayapi.com.tr</span>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
