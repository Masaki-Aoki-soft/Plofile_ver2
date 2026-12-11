import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/navBar";
import { NextFont } from "next/dist/compiled/@next/font";
import { ToasterContext } from "./context/ToastContext";
import { ReactNode, Suspense } from "react";
import { SkillsProvider } from "./context/SkillsContext";
import { GoogleAnalytics } from "@next/third-parties/google";
import profileData from "./data/profileData.json";
import skillsData from "./data/skillsData.json";
import {
  ogImage,
  siteDescription,
  siteName,
  siteUrl,
  twitterId,
} from "@/lib/site";

// Googleフォント'Inter'を読み込み、ラテン文字のサブセットを指定
const inter: NextFont = Inter({ subsets: ["latin"] });

// サイトのURL・基本情報は src/lib/site.ts にまとめている（sitemap.ts / robots.ts / 各ページと共通）
const gaId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID!;

// 構造化データ（JSON-LD）: サイト情報と人物情報
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      alternateName: ["青木雅季", "Masaki Aoki"], // Google検索のサイト名の候補
      inLanguage: "ja",
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profileData.nameJa,
      alternateName: profileData.nameEn,
      url: siteUrl,
      image: `${siteUrl}/sub-icon.png`,
      jobTitle: "フロントエンドエンジニア",
      worksFor: { "@type": "Organization", name: "株式会社MarbullX" },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "芝浦工業大学大学院",
      },
      alumniOf: { "@type": "CollegeOrUniversity", name: "芝浦工業大学" },
      knowsAbout: skillsData.flatMap((category) =>
        category.models.map((model) => model.name),
      ),
      sameAs: [
        "https://github.com/Masaki-Aoki-soft",
        `https://x.com/${twitterId.replace("@", "")}`,
      ],
    },
  ],
};

// Next.jsのメタデータ設定
// ※ canonical はここに書かない（全ページに継承され、下層ページが「トップの重複」扱いになるため）
//    各ページ（page.tsx またはそのディレクトリの layout.tsx）で createPageMetadata() を使って設定する
export const metadata: Metadata = {
  // メタデータの基準となるURL（相対パスはすべてここから解決される）
  metadataBase: new URL(siteUrl),
  // デフォルトのタイトルとテンプレート
  title: {
    default: siteName, // トップ: 青木雅季（Masaki Aoki）
    template: `%s | ${siteName}`, // 下層: About | 青木雅季（Masaki Aoki）
  },
  description: siteDescription, // サイトの説明
  verification: {
    google: "lh7tuH0zYIUI9xM1krVk0m-OrrH0VSKp4PQClGVNGII",
  },
  keywords: [
    "青木雅季",
    "Masaki Aoki",
    "ポートフォリオ",
    "芝浦工業大学",
    "フロントエンドエンジニア",
  ], // SEOキーワード（Googleは評価に使わないが他の検索エンジン向けに残す）
  // Open Graphプロトコルの設定（Facebookなどで表示される情報）
  openGraph: {
    type: "website",
    locale: "ja_JP",
    title: siteName,
    description: siteDescription,
    siteName: siteName,
    images: [ogImage],
  },
  // Twitterカードの設定
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: [ogImage],
    creator: twitterId,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      {/* overflow-x-clip: 万一はみ出す要素があっても横スクロールで画面が切れて見えないようにする（sticky のナビは維持される） */}
      <body
        className={`${inter.className} text-amber-200 min-h-dvh overflow-x-clip`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Suspense>
          <SkillsProvider>
            <Navbar />
            <ToasterContext />
            {children}
          </SkillsProvider>
        </Suspense>
      </body>
      <GoogleAnalytics gaId={gaId} />
    </html>
  );
}
