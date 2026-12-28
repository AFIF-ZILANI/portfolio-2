"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContactForm } from "@/components/sections/contact-form";

const CONTACT_VENTURES = [
    { name: "ZeroD Farms", note: "Poultry orders and farm visits", href: "https://farms.zerod.bd" },
    { name: "ZeroD Agency", note: "Websites for your business", href: "https://agency.zerod.bd" },
    { name: "ZeroD", note: "The group and partnerships", href: "https://zerod.bd" },
];

export function Contact({ heading }: { heading: string }) {
    return (
        <section id="contact" className="py-24 md:py-32 border-t border-border">
            <div className="container mx-auto px-6 max-w-6xl">
                <SectionHeading eyebrow="Contact" title={heading} />
                <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
                    <div className="space-y-8">
                        <p className="text-lg leading-relaxed text-muted-foreground">
                            Orders for the farm, a website for your business, or a conversation
                            about ZeroD: answer three short questions and I&apos;ll get back to you.
                        </p>
                        <ul className="divide-y divide-border border-y border-border">
                            {CONTACT_VENTURES.map((v) => (
                                <li key={v.href}>
                                    <a
                                        href={v.href}
                                        target="_blank"
                                        rel="noopener"
                                        className="group flex items-center justify-between py-4 transition-colors hover:text-primary"
                                    >
                                        <span>
                                            <span className="block font-medium">{v.name}</span>
                                            <span className="block text-sm text-muted-foreground">
                                                {v.note}
                                            </span>
                                        </span>
                                        <span className="font-mono text-xs text-muted-foreground group-hover:text-primary">
                                            {v.href.replace("https://", "")} ↗
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <ContactForm />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
