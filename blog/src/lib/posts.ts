import type { Root, ElementContent } from 'hast';
import { authorName, authorProfile, personId } from '../../../shared/seo-identity';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import readingTime from 'reading-time';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export const blogAuthor = { name: authorName, url: authorProfile, id: personId };

export interface PostCover {
    path: string;
    alt: string;
    width: number;
    height: number;
}

export interface PostMetadata {
    title: string;
    date: string;
    tags: string[];
    // Archive dates are not necessarily publication dates. Add publication
    // or revision dates only when those events can be established.
    publishedDate?: string;
    modifiedDate?: string;
    cover?: PostCover;
    excerpt: string;
    author?: string;
}

export interface Post extends PostMetadata {
    slug: string;
    content: string;
    readingTime: string;
}

export function getAllPosts(): Post[] {
    if (!fs.existsSync(postsDirectory)) {
        return [];
    }

    const fileNames = fs.readdirSync(postsDirectory);
    const allPostsData = fileNames
        .filter((fileName) => fileName.endsWith('.md'))
        .map((fileName) => {
            const slug = fileName.replace(/\.md$/, '');
            const fullPath = path.join(postsDirectory, fileName);
            const fileContents = fs.readFileSync(fullPath, 'utf8');
            const { data, content } = matter(fileContents);
            const stats = readingTime(content);

            return {
                slug,
                ...(data as PostMetadata),
                content,
                readingTime: stats.text,
            };
        });

    return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
    const fullPath = path.join(postsDirectory, `${slug}.md`);

    if (!fs.existsSync(fullPath)) {
        return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    const stats = readingTime(content);

    return {
        slug,
        ...(data as PostMetadata),
        content,
        readingTime: stats.text,
    };
}

function formatTables() {
    return (tree: Root) => {
        let tableNumber = 0;

        function wrapTables(parent: Root | import('hast').Element) {
            for (let index = 0; index < parent.children.length; index++) {
                const node = parent.children[index];
                if (node.type !== 'element') continue;
                if (node.tagName !== 'table') {
                    wrapTables(node);
                    continue;
                }

                tableNumber++;
                for (const group of node.children) {
                    if (group.type !== 'element' || group.tagName !== 'thead') continue;
                    for (const row of group.children) {
                        if (row.type !== 'element') continue;
                        for (const cell of row.children) {
                            if (cell.type === 'element' && cell.tagName === 'th') cell.properties.scope = 'col';
                        }
                    }
                }
                parent.children[index] = {
                    type: 'element',
                    tagName: 'div',
                    properties: {
                        className: ['article-table-scroll'],
                        tabIndex: 0,
                        role: 'region',
                        ariaLabel: `Article table ${tableNumber}`,
                    },
                    children: [node],
                };
            }
        }

        wrapTables(tree);
    };
}

export async function markdownToHtml(markdown: string) {
    const headings: { id: string; title: string }[] = [];
    const result = await unified()
        .use(remarkParse)
        .use(remarkGfm)
        .use(remarkRehype, { allowDangerousHtml: true })
        .use(rehypeSlug)
        .use(function collectHeadings() {
            return (tree: Root) => {
                for (const node of tree.children) {
                    if (node.type !== 'element' || node.tagName !== 'h2') continue;
                    const id = node.properties.id;
                    if (typeof id !== 'string') continue;
                    const title = node.children.map(function textOf(child: ElementContent): string {
                        if ('value' in child && child.type === 'text') return child.value;
                        if ('children' in child) return child.children.map(textOf).join('');
                        return '';
                    }).join('').trim();
                    if (title) headings.push({ id, title });
                }
            };
        })
        .use(rehypeAutolinkHeadings, { behavior: 'wrap' })
        .use(formatTables)
        .use(rehypeHighlight)
        .use(rehypeStringify, { allowDangerousHtml: true })
        .process(markdown);

    return { html: result.toString(), headings };
}

export function getAllTags(): string[] {
    const posts = getAllPosts();
    const tags = new Set<string>();

    posts.forEach((post) => {
        post.tags?.forEach((tag) => tags.add(tag));
    });

    return Array.from(tags).sort();
}

export function getPostsByTag(tag: string): Post[] {
    const posts = getAllPosts();
    return posts.filter((post) => post.tags?.includes(tag));
}
