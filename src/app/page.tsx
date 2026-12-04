/* トップページ */
// 中身は "use client" のコンポーネントなので、メタデータを設定するためにサーバーコンポーネントで包む

import type { Metadata } from "next";
import HomePage from "./components/HomePage";
import { createPageMetadata, pages } from "@/lib/site";

export const metadata: Metadata = createPageMetadata(pages.home);

export default function Page() {
  return <HomePage />;
}
