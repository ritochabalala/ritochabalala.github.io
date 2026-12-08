import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { site } from '@/data/site';

export default function Contact() {
    return (
        <section id="contact" className="section">
            <div className="container-page">
                <div className="card">
                    <div className="grid lg:grid-cols-2 gap-10 items-center">
                        <div>
                            <span className="section-eyebrow">Contact</span>
                            <h2 className="section-title">Let&apos;s discuss the problem you need to solve.</h2>
                            <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-md">
                                I&apos;m open to focused collaborations in software engineering,
                                cloud, and applied AI. Email or LinkedIn is the best place to start.
                            </p>
                            <p className="mt-4 inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                <MapPin className="h-4 w-4" /> {site.location}
                            </p>
                            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                                References available on request.
                            </p>
                        </div>

                        <ul className="space-y-3">
                            <li>
                                <a
                                    href={`mailto:${site.email}`}
                                    className="card flex items-center justify-between hover:border-brand-400/40"
                                >
                                    <span className="inline-flex items-center gap-3 text-slate-900 dark:text-white">
                                        <Mail className="h-5 w-5 text-brand-500 dark:text-brand-400" /> {site.email}
                                    </span>
                                    <span className="text-xs text-slate-500 dark:text-slate-400">Gmail</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={site.socials.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="card flex items-center justify-between hover:border-brand-400/40"
                                >
                                    <span className="inline-flex items-center gap-3 text-slate-900 dark:text-white">
                                        <Linkedin className="h-5 w-5 text-brand-500 dark:text-brand-400" /> Rito Chabalala
                                    </span>
                                    <span className="text-xs text-slate-500 dark:text-slate-400">LinkedIn</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={site.socials.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="card flex items-center justify-between hover:border-brand-400/40"
                                >
                                    <span className="inline-flex items-center gap-3 text-slate-900 dark:text-white">
                                        <Github className="h-5 w-5 text-brand-500 dark:text-brand-400" /> @ritochabalala
                                    </span>
                                    <span className="text-xs text-slate-500 dark:text-slate-400">GitHub</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
