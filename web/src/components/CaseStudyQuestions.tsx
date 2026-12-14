'use client';

import { useState } from 'react';

export type CaseStudyQuestion = { question: string; answer: string };

export function CaseStudyQuestions({ questions }: { questions: CaseStudyQuestion[] }) {
    const [query, setQuery] = useState('');
    const text = query.trim().toLowerCase();
    const visible = questions.filter(item => `${item.question} ${item.answer}`.toLowerCase().includes(text));

    return (
        <section className="mt-10 border-t border-gray-200 pt-7" aria-labelledby="case-questions">
            <h2 id="case-questions" className="text-2xl font-bold tracking-tight">Common questions</h2>
            <label className="mt-3 grid max-w-sm gap-1.5 text-sm font-semibold">
                Search questions
                <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                    placeholder="Filter questions and answers" className="rounded-md border border-gray-300 bg-white px-3 py-2" />
            </label>
            {text && <p role="status" className="mt-2 text-sm text-gray-600">{visible.length} {visible.length === 1 ? 'question' : 'questions'} found</p>}
            <div className="mt-3">
                {visible.map(item => (
                    <details key={item.question} className="border-b border-gray-200 py-3">
                        <summary className="cursor-pointer font-semibold">{item.question}</summary>
                        <p className="mt-2 leading-relaxed text-gray-700">{item.answer}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
