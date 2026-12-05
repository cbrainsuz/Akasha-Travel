// Blog post shape. The posts themselves: src/content/blog/<slug>.json (translations: blog/<lang>/<slug>.json).
export interface PostSection { heading: string; paragraphs: string[]; img: string | null }
export interface Post {
  slug: string; title: string; category: string; date: string; img: string; thumb: string; hero: string;
  excerpt: string; intro: string; sections: PostSection[]; quote: string; outro: string;
}
export interface Comment { text: string; name: string; date: string; avatar: string }
