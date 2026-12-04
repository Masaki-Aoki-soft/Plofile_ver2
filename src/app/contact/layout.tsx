import type { Metadata } from "next";
import type { ReactNode } from "react";
import { createPageMetadata, pages } from "@/lib/site";

// page.tsx が "use client" のため、メタデータはこの layout.tsx で設定する
export const metadata: Metadata = createPageMetadata(pages.contact);

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
