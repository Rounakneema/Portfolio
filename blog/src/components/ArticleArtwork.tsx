import { editorial } from '@/lib/editorial';

export function ArticleArtwork({ slug }: { slug: string }) {
  const style = editorial(slug).art;
  return (
    <div className={`editorial-art art-${style}`} aria-hidden="true">
      <div>{style === 'graph' ? (
        <>
          <i>Repository</i><i>Imports</i><i>Symbols</i><i>Calls</i><i />
        </>
      ) : (
        <><i /><i /><i /><i /><i /></>
      )}</div>
    </div>
  );
}
