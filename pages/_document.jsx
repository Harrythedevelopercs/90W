import { Html, Head, Main, NextScript } from 'next/document';
import { getPage } from '../lib/pages';

function slugFromQuery(query) {
  const slug = query && query.slug;
  if (!slug) return '';
  return Array.isArray(slug) ? slug.join('/') : String(slug);
}

export default function Document({ page }) {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />
        <title>{page.title}</title>
        {page.description ? <meta name="description" content={page.description} /> : null}
        {page.canonical ? <link rel="canonical" href={page.canonical} /> : null}
        <meta property="og:title" content={page.title} />
        {page.description ? <meta property="og:description" content={page.description} /> : null}
        {page.ogImage ? <meta property="og:image" content={page.ogImage} /> : null}
        <link rel="shortcut icon" href="/assets/images/71three-favicon.ico" type="image/x-icon" />
        {page.styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        {page.headStyles.map((css, i) => (
          <style key={i} dangerouslySetInnerHTML={{ __html: css }} />
        ))}
        {page.headScripts.map((script, i) =>
          script.src ? (
            <script key={i} src={script.src} type={script.type || undefined} />
          ) : (
            <script key={i} type={script.type || undefined} dangerouslySetInnerHTML={{ __html: script.code }} />
          )
        )}
      </Head>
      <body className={page.bodyClass}>
        <Main />
        {page.scripts.map((script, i) =>
          script.src ? (
            <script key={i} src={script.src} type={script.type || undefined} />
          ) : (
            <script key={i} type={script.type || undefined} dangerouslySetInnerHTML={{ __html: script.code }} />
          )
        )}
        <script src="/local-forms.js" />
        <NextScript />
      </body>
    </Html>
  );
}

Document.getInitialProps = async (ctx) => {
  const initialProps = await ctx.defaultGetInitialProps(ctx);
  const slug = slugFromQuery(ctx.query);
  const page = getPage(slug);
  return { ...initialProps, page };
};
