import { editorial } from '@/lib/editorial';

export function ArticleArtwork({ slug }: { slug: string }) {
  return (
    <div className={`editorial-art art-${editorial(slug).art}`} aria-hidden="true">
      <div><i /><i /><i /><i /><i /></div>
    </div>
  );
}
