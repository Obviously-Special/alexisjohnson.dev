import rss from '@astrojs/rss';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';
import { getPosts, postUrl } from '../lib/posts';
import { SITE } from '../lib/site';

const markdown = new MarkdownIt({ html: true, linkify: true, typographer: true });

// The full text of every post, so people can read in their feed reader.
export async function GET(context) {
  const posts = (await getPosts()).filter((post) => !post.data.draft);
  const absolute = (url) => {
    try {
      return new URL(url, context.site).href;
    } catch {
      return url;
    }
  };

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: postUrl(post),
      categories: post.data.tags,
      content: sanitizeHtml(markdown.render(post.body ?? ''), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
        allowedAttributes: {
          ...sanitizeHtml.defaults.allowedAttributes,
          img: ['src', 'alt', 'title', 'width', 'height'],
        },
        transformTags: {
          a: (tagName, attribs) => ({ tagName, attribs: { ...attribs, href: absolute(attribs.href ?? '') } }),
          img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, src: absolute(attribs.src ?? '') } }),
        },
      }),
    })),
    customData: '<language>en-gb</language>',
  });
}
