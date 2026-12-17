import { productCopy, type ProductSlug } from './product-copy';

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}
export const projectFaqs: Record<string, FaqItem[]> = Object.fromEntries(
  (Object.keys(productCopy) as ProductSlug[]).map(slug => {
    const p = productCopy[slug];
    const entries: FaqItem[] = [
      { question: "What is " + p.name + "?", answer: p.intro, category: "Overview" },
      { question: "What problem does " + p.name + " solve?", answer: p.problem, category: "Overview" },
      { question: "What can I do with " + p.name + "?", answer: p.features.map(([title, detail]) => title + ": " + detail).join(" "), category: "Capabilities" },
      { question: "How does the " + p.name + " workflow work?", answer: p.steps.map(([title, detail]) => title + ": " + detail).join(" "), category: "Workflow" },
      { question: "What outputs can I expect from " + p.name + "?", answer: p.outcomes.join(". ") + ".", category: "Outcomes" },
      { question: "Who is " + p.name + " designed for?", answer: p.audiences.map(([title, detail]) => title + ": " + detail).join(" "), category: "Use cases" },
      { question: "What is the current availability of " + p.name + "?", answer: p.status, category: "Access" },
      ...p.extra.map(([question, answer]) => ({ question, answer, category: "Practical questions" })),
      { question: "Where can I review the engineering behind " + p.name + "?", answer: "Open the Under the Hood links on the product page for architecture and available technical documents. The project showcase is by Rounak Neema.", category: "Engineering" },
    ];
    return [slug, entries];
  })
);
