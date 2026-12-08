import Image from 'next/image';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { site } from '@/data/site';

export default function Hero() {
    return (
        <section id="top" className="pt-32 pb-16 sm:pt-40 sm:pb-20">
            <div className="container-page grid lg:grid-cols-[1.35fr_0.9fr] gap-12 lg:gap-20 items-center">
                <div>
                    <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 dark:text-slate-400 animate-fade-up">
                        <span className="font-medium text-brand-700 dark:text-brand-300">{site.role}</span>
                        <span className="h-3 w-px bg-slate-300 dark:bg-white/15" aria-hidden="true" />
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" /> {site.location}
                        </span>
                    </div>

                    <h1 className="animate-fade-up max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-950 dark:text-white leading-[1.08]">
                        I build reliable software for complex business problems.
                    </h1>

                    <p className="animate-fade-up mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                        I&apos;m <span className="font-medium text-slate-950 dark:text-white">{site.name}</span>,
                        an AI / Software Engineer and Data Scientist with 4+ years of experience delivering
                        data-driven, machine learning, and enterprise AI solutions across production environments.
                    </p>

                    <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3">
                        <a href="#projects" className="btn-primary">
                            View my work <ArrowRight className="h-4 w-4" />
                        </a>
                        <a href="#contact" className="btn-ghost">
                            <Mail className="h-4 w-4" /> Start a conversation
                        </a>
                        {site.cv && (
                            <a
                                href={site.cv}
                                target="_blank"
                                rel="noreferrer"
                                download
                                className="btn-ghost"
                            >
                                <Download className="h-4 w-4" /> Download CV
                            </a>
                        )}
                    </div>

                    <div className="animate-fade-up mt-6 flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
                        <a href={site.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn">
                            <Github className="h-4 w-4" />
                        </a>
                        <a href={site.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn">
                            <Linkedin className="h-4 w-4" />
                        </a>
                    </div>

                    <dl className="animate-fade-up mt-12 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 max-w-3xl border-y border-slate-200 dark:border-white/10 py-6">
                        {[
                            { k: '4+', v: 'Years building software' },
                            { k: 'Azure', v: 'Cloud-native delivery' },
                            { k: 'Production', v: 'Applied AI systems' },
                            { k: 'SA / DE', v: 'Cross-region teams' },
                        ].map((s) => (
                            <div key={s.v}>
                                <dt className="text-lg font-semibold text-slate-950 dark:text-white">{s.k}</dt>
                                <dd className="text-xs text-slate-500 dark:text-slate-400 mt-1">{s.v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="hidden lg:block animate-fade-up">
                    <figure className="mx-auto max-w-sm">
                        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-3 dark:border-white/10 dark:bg-white/5">
                            <Image
                                src="/hero-portrait.png"
                                alt={`${site.name} portrait`}
                                width={1000}
                                height={1000}
                                priority
                                className="aspect-[4/5] w-full rounded-lg object-cover object-top"
                            />
                        </div>
                        <figcaption className="mt-4 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                            <span>Available for select collaborations</span>
                            <span className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Open
                            </span>
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}
