import { dizzyHub, hubPath } from './dizzy-hub';
import { guidesFor, guidePath } from '../../../shared/product-guides';
import { productCopy, productOrigin, engineeringPaths, type ProductSlug } from './product-copy';
export function productReference(slug: ProductSlug) {
  const p = productCopy[slug], origin = productOrigin(slug);
  return [
    '# ' + p.name, '> ' + p.desc, '', p.intro, '', '## Project status', p.status, '', '## Capabilities',
    ...p.features.map(([title, detail]) => '- ' + title + ': ' + detail), '', '## Workflow',
    ...p.steps.map(([title, detail]) => '- ' + title + ': ' + detail), '', '## Outputs',
    ...p.outcomes.map(item => '- ' + item), '', '## References', '- [Product showcase](' + origin + '/)',
    ...engineeringPaths[slug].map(([label,path]) => '- [' + label + '](' + origin + '/' + path + ')'),
    ...guidesFor(slug).map(guide => '- [' + guide.title + '](' + origin + guidePath(guide) + ')'),
    ...(slug === 'dizzy' ? dizzyHub.map(page => '- [' + page.title + '](' + origin + hubPath(page) + ')') : []),
    ...(p.source ? ['- [Source](' + p.source + ')'] : []), '- [Author: Rounak Neema](https://rounakneema.in)'
  ].join('\n');
}
