'use client';

import { useState } from 'react';
import type { FaqItem } from '@/lib/projectFaqs';

export function SearchableFaq({ items, projectName }: { items: FaqItem[]; projectName: string }) {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('');
    const categories = Array.from(new Set(items.flatMap(item => item.category ? [item.category] : [])));
    const term = query.trim().toLowerCase();
    const matches = items.filter(item => (!category || item.category === category)
        && [item.question, item.answer, item.category].some(value => value?.toLowerCase().includes(term)));

    return (
        <section id="faq" className="project-faq" aria-labelledby="project-faq-title">
            <h2 id="project-faq-title">Frequently asked questions</h2>
            <div className="project-faq-filters">
                <label>
                    Search questions
                    <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                        placeholder={`Search ${projectName} FAQs`} />
                </label>
                {categories.length > 0 && (
                    <label>
                        Topic
                        <select value={category} onChange={event => setCategory(event.target.value)}>
                            <option value="">All topics</option>
                            {categories.map(item => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </label>
                )}
            </div>
            <p className="project-faq-count" role="status">{matches.length} of {items.length} questions</p>
            {matches.length === 0 ? (
                <p>No questions match. <button type="button" onClick={() => { setQuery(''); setCategory(''); }}>Clear filters</button></p>
            ) : (
                <div className="project-faq-list">
                    {matches.map((item, index) => (
                        <details key={item.question} open={index === 0}>
                            <summary>
                                <span>{item.category && <small>{item.category}</small>}{item.question}</span>
                            </summary>
                            <p className="project-faq-answer">{item.answer}</p>
                        </details>
                    ))}
                </div>
            )}
        </section>
    );
}
