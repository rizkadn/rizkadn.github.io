import { getCollection } from 'astro:content';

/** Tulisan terbaru lebih dulu. Draf hanya tampil saat `npm run dev`. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
