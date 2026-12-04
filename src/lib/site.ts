import type { Metadata } from "next";

// サイトのURL
// - 環境変数が未設定・空文字でも本番URLにフォールバックする（?? は空文字を拾えないので || を使う）
// - 末尾スラッシュを除去して "https://example.com//portfolio.png" のような二重スラッシュを防ぐ
const DEFAULT_SITE_URL = "https://masaki-aoki-profile.vercel.app";
export const siteUrl: string = (
  process.env.NEXT_PUBLIC_APP_BASE_URL || DEFAULT_SITE_URL
).replace(/\/+$/, "");

// サイトの基本情報
export const siteName: string = "青木雅季（Masaki Aoki）"; // トップページのタイトル・下層ページのタイトル末尾・サイト名
export const siteDescription: string =
  "芝浦工業大学大学院 理工学研究科 電気電子情報工学専攻の青木雅季（Masaki Aoki）のポートフォリオ。フロントエンドエンジニアとしての制作物やスキルを紹介しています。";
export const twitterId: string = "@masaki_0218"; // TwitterのID

// OGP画像（metadataBase からの相対パス）
export const ogImage = {
  url: "/portfolio.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "青木雅季（Masaki Aoki） Portfolio",
};

// 各ページの情報（sitemap.ts と各ページのメタデータの両方で使う）
// ページを追加したらここにも追記する
export const pages = {
  home: {
    path: "/",
    title: undefined,
    description: siteDescription,
  },
  about: {
    path: "/about",
    title: "About",
    description:
      "青木雅季（Masaki Aoki）のプロフィールと経歴。芝浦工業大学大学院での研究や、フロントエンドエンジニアとしての歩みを紹介しています。",
  },
  works: {
    path: "/works",
    title: "Works",
    description:
      "青木雅季（Masaki Aoki）がこれまでに制作したWebアプリケーションや個人開発の作品を紹介しています。",
  },
  skills: {
    path: "/skills",
    title: "Skills",
    description:
      "青木雅季（Masaki Aoki）の技術スタック。フロントエンドを中心に、使用している言語・フレームワーク・ツールを紹介しています。",
  },
  contact: {
    path: "/contact",
    title: "Contact",
    description:
      "青木雅季（Masaki Aoki）へのお問い合わせページです。お仕事のご依頼やご相談はこちらからどうぞ。",
  },
} as const satisfies Record<
  string,
  { path: string; title: string | undefined; description: string }
>;

type PageInfo = (typeof pages)[keyof typeof pages];

// ページごとのメタデータを作る
// - canonical / og:url をそのページ自身のURLにする（下層ページが「トップの重複」扱いされないように）
// - openGraph / twitter は親の値とマージされず丸ごと置き換わるので、画像なども含めてすべて指定する
export function createPageMetadata(page: PageInfo): Metadata {
  const fullTitle = page.title ? `${page.title} | ${siteName}` : siteName;

  return {
    ...(page.title && { title: page.title }), // layout.tsx の template で「About | 青木雅季（Masaki Aoki）」になる
    description: page.description,
    alternates: {
      canonical: page.path,
    },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: siteName,
      title: fullTitle,
      description: page.description,
      url: page.path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: page.description,
      images: [ogImage],
      creator: twitterId,
    },
  };
}
