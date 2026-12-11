import { getPage, getRoutes } from '../lib/pages';

export default function CatchAllPage({ page }) {
  return <div id="page-root" dangerouslySetInnerHTML={{ __html: page.markup }} />;
}

export async function getStaticPaths() {
  const paths = getRoutes().map((route) => ({
    params: { slug: route.slug ? route.slug.split('/') : false }
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const slug = params && params.slug ? (Array.isArray(params.slug) ? params.slug.join('/') : String(params.slug)) : '';
  const page = getPage(slug);
  if (!page) return { notFound: true };
  return { props: { page } };
}
