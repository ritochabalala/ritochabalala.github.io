'use client';

import { ArrowUpRight, Github } from 'lucide-react';
import { useState } from 'react';
import { projectCategories, projects, type ProjectCategory } from '@/data/projects';

type ProjectFilter = ProjectCategory | 'All';

const filters: ProjectFilter[] = ['All', ...projectCategories];

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
    const [activeYear, setActiveYear] = useState('All');
    const years = Array.from(
        new Set(projects.flatMap((project) => project.year ? [project.year] : []))
    ).sort((a, b) => b.localeCompare(a));
    const countFor = (category: ProjectFilter, year: string) =>
        projects.filter((project) =>
            (category === 'All' || project.categories.includes(category)) &&
            (year === 'All' || project.year === year)
        ).length;
    const filteredProjects = projects
        .filter((project) =>
            (activeFilter === 'All' || project.categories.includes(activeFilter)) &&
            (activeYear === 'All' || project.year === activeYear)
        )
        .sort((a, b) => (b.year ?? '').localeCompare(a.year ?? ''));

    return (
        <section id="projects" className="section">
            <div className="container-page">
                <div className="max-w-2xl">
                    <span className="section-eyebrow">Projects</span>
                    <h2 className="section-title">Selected work</h2>
                    <p className="mt-4 text-slate-600 dark:text-slate-400">
                        Enterprise platforms, data products, and applied AI systems built for real users.
                    </p>
                    <a
                        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-slate-900 dark:text-white link-underline"
                        href="https://github.com/ritochabalala?tab=repositories"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Browse all repositories <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
                        {filters.map((filter) => {
                            const count = countFor(filter, activeYear);
                            const isActive = activeFilter === filter;

                            return (
                                <button
                                    key={filter}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 ${
                                        isActive
                                            ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/20'
                                    }`}
                                >
                                    {filter}
                                    <span className={isActive ? 'text-white/70 dark:text-slate-600' : 'text-slate-400'}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                        Year
                        <select
                            aria-label="Filter projects by year"
                            value={activeYear}
                            onChange={(event) => setActiveYear(event.target.value)}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
                        >
                            <option value="All">All years ({countFor(activeFilter, 'All')})</option>
                            {years.map((year) => (
                                <option key={year} value={year}>
                                    {year} ({countFor(activeFilter, year)})
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
                    Showing {filteredProjects.length} of {projects.length} projects
                </p>

                {filteredProjects.length > 0 ? (
                    <div className="mt-5 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredProjects.map((p) => (
                            <article key={p.title} className="card group flex flex-col">
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-slate-900 dark:text-white font-semibold leading-snug">
                                        {p.title}
                                    </h3>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                        {p.year && <span className="chip">{p.year}</span>}
                                        {p.highlight && (
                                            <span className="chip !border-brand-400/40 !text-brand-700 dark:!text-brand-300">
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                                    {p.description}
                                </p>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {p.tags.map((t) => (
                                        <li key={t} className="chip">{t}</li>
                                    ))}
                                </ul>
                                <div className="mt-5 flex items-center gap-4 text-sm">
                                    {p.repo && (
                                        <div className="inline-flex items-center gap-2">
                                            <a
                                                href={p.repo}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                                            >
                                                <Github className="h-4 w-4" /> Code
                                            </a>
                                            {p.repoVisibility && (
                                                <span className="chip">
                                                    {p.repoVisibility === 'internal'
                                                        ? 'Internal repo'
                                                        : `${p.repoVisibility === 'public' ? 'Public' : 'Private'} repo`}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                    {p.href && (
                                        <a
                                            href={p.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                                        >
                                            Live <ArrowUpRight className="h-4 w-4" />
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="card mt-5 text-sm text-slate-600 dark:text-slate-300">
                        No projects match the selected category and year.
                    </p>
                )}
            </div>
        </section>
    );
}
