import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { articleSlug, getPublishedArticles, getPublishedTopics } from '../lib/content';
import { absolute } from '../lib/seo';
import { u } from '../lib/url';

export const GET: APIRoute = async ({ site }) => {
  const articles = await getPublishedArticles();
  const topics = await getPublishedTopics();
  const link = (path: string) => absolute(u(path), site);
  const text = [`# ${SITE.name}`, '', `> ${SITE.description}`, '', '## 網站資訊',
    `- [品牌理念](${link('/about/')})`, `- [產品](${link('/shop/')})`, `- [合作關係與購物說明](${link('/disclosure/')})`, `- [資料來源與更正](${link('/editorial-policy/')})`, `- [RSS](${link('/rss.xml')})`, '',
    '## 主題指南', ...topics.map((entry) => `- [${entry.data.title}](${link(`/topics/${entry.id}/`)}): ${entry.data.description}`), '',
    '## 已發布文章', ...articles.map((entry) => `- [${entry.data.title}](${link(`/articles/${articleSlug(entry)}/`)}): ${entry.data.description}`), ''].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
