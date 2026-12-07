// Run from the repository root: node web/src/app/open-source/sync-github.mjs
// Review the output, then add --write to refresh the checked-in GitHub record.
// Public API only. The site's build and runtime never depend on GitHub.
import { writeFile, rename, rm } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

const record = new URL('./verified-pr.json', import.meta.url);
const repository = 'pg-sharding/spqr';
const number = 1992;
const url = `https://github.com/${repository}/pull/${number}`;
const api = `https://api.github.com/repos/${repository}/pulls/${number}`;
const author = 'Rounakneema';

async function get(path) {
    const response = await fetch(`${api}${path}`, {
        headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
        signal: AbortSignal.timeout(8000),
        redirect: 'error',
    });
    if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
    return response.json();
}

const isLogin = (value) => typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/.test(value);
const isUtcDate = (value) => typeof value === 'string' &&
    /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(value) && Number.isFinite(Date.parse(value));
const canApprove = new Set(['MEMBER', 'OWNER', 'COLLABORATOR']);

async function main() {
    const args = process.argv.slice(2);
    if (args.length && (args.length !== 1 || args[0] !== '--write')) {
        throw new Error('Usage: node web/src/app/open-source/sync-github.mjs [--write]');
    }
    const [pr, reviews] = await Promise.all([get(''), get('/reviews?per_page=100')]);
    if (pr?.html_url !== url || pr?.base?.repo?.full_name !== repository || pr?.number !== number ||
        pr?.user?.login?.toLowerCase() !== author.toLowerCase() || pr?.merged !== true ||
        !isUtcDate(pr.merged_at) || !isLogin(pr?.merged_by?.login) ||
        typeof pr?.title !== 'string' || !pr.title.trim() || !Array.isArray(reviews) || reviews.length >= 100) {
        throw new Error('GitHub data did not verify the expected merged pull request and bounded review list');
    }
    const approved = reviews.find((review) => review?.state === 'APPROVED' &&
        canApprove.has(review.author_association) && isLogin(review?.user?.login) &&
        isUtcDate(review.submitted_at) && Date.parse(review.submitted_at) <= Date.parse(pr.merged_at));
    if (!approved) throw new Error('Could not verify an authorized approval before the merge');
    const contents = JSON.stringify({
        repository, number, title: pr.title.trim(), url, author: pr.user.login,
        approvedBy: approved.user.login, mergedBy: pr.merged_by.login, mergedAt: pr.merged_at,
    }, null, 2) + '\n';
    if (args[0] === '--write') {
        const temporary = new URL(`./.verified-pr-${randomUUID()}.tmp`, import.meta.url);
        try {
            await writeFile(temporary, contents, { flag: 'wx' });
            await rename(temporary, record);
        } finally {
            await rm(temporary, { force: true });
        }
    }
    process.stdout.write(contents);
}

main().catch((error) => {
    process.stderr.write(`GitHub refresh failed: ${error.message}\n`);
    process.exitCode = 1;
});
