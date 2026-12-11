"use client";

import { NextPage } from "next";
import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedLeaves } from "../components/leafAnimation";
import { AprilFonts } from "@/../public/fonts/AprilFonts";
import { YasashisaFont } from "@/../public/fonts/YasashisaFonts";
import aboutData from "../data/aboutData.json";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"; // 追加

const AboutPage: NextPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  const data = aboutData;

  return (
    /*
      レイアウト方針:
      - lg 未満: 通常のページスクロール（固定高さにしないので、画面の高さが低くても内容が切れない）
      - lg 以上: ナビバー(4rem)を除いた画面の高さに収め、左右のカラムをそれぞれ独立してスクロールさせる
        （以前は md 以上で fixed + overflow-hidden にしていたため、高さの低いPCで下部が切れていた）
    */
    <div className="relative bg-[#1A0F00] text-amber-200 min-h-[calc(100dvh-4rem)] lg:h-[calc(100dvh-4rem)] lg:overflow-hidden">
      {/* 背景の葉のアニメーション */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatedLeaves />
      </div>

      <motion.main
        className="relative z-10 mx-auto max-w-7xl p-4 sm:p-6 lg:p-8 lg:h-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start lg:h-full"
          variants={itemVariants}
        >
          {/* 左側のプロフィールセクション（lg 以上では高さが足りない場合にこのカラムだけスクロール） */}
          <ScrollArea className="md:col-span-1 lg:h-full">
            <div className="flex flex-col items-center space-y-5 md:space-y-6 pb-4 lg:pr-3">
              {/* プロフィール画像 */}
              <div className="relative shrink-0 w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 bg-amber-800 rounded-full flex items-center justify-center shadow-lg">
                <Image
                  src="/sub-icon.png"
                  alt="Sub Icon"
                  fill
                  sizes="(min-width: 768px) 192px, (min-width: 640px) 176px, 160px"
                  className="rounded-full border-2 border-amber-700 bg-[#8b4513] shadow-lg object-cover"
                  priority
                />
              </div>

              {/* 名前と肩書き */}
              <div className="text-center px-2">
                <h1 className="flex items-baseline justify-center gap-x-2 sm:gap-x-3 flex-wrap">
                  <span
                    className={`${YasashisaFont.className} text-3xl sm:text-4xl md:text-3xl xl:text-4xl font-bold whitespace-nowrap`}
                  >
                    青木 雅季
                  </span>
                  <span className="opacity-70 text-2xl sm:text-3xl md:text-2xl xl:text-3xl">
                    /
                  </span>
                  <span
                    className={`${AprilFonts.className} text-3xl sm:text-4xl md:text-3xl xl:text-4xl font-bold whitespace-nowrap`}
                  >
                    Masaki Aoki
                  </span>
                </h1>
                <p
                  className={`${AprilFonts.className} text-amber-300 text-xl sm:text-2xl mt-1`}
                >
                  Web & Hard Engineer
                </p>
              </div>

              {/* 誕生日 */}
              <div className="w-full max-w-xs">
                <Label
                  htmlFor="birthday"
                  className="mt-2 mb-2 block text-amber-300"
                >
                  Birthday
                </Label>
                <Input
                  id="birthday"
                  type="date"
                  value="2004-02-18"
                  readOnly
                  className="w-full bg-transparent border-amber-700/50 text-amber-200 cursor-default focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>

              {/* 自己紹介文 */}
              <div className="text-base sm:text-lg text-center md:text-left px-2 md:px-0">
                <p className="leading-relaxed">
                  芝浦工業大学大学院で宇宙・制御工学を専攻してます。Webアプリの開発や学部時代に所属していた「鳥人間」という部活動ではマイコンを使った電子回路設計、Androidアプリ開発なんかも担っていました。
                  趣味は幼少期から習っているピアノです。
                </p>
                <p className="leading-relaxed mt-2">
                  好きな動物はテーマの通り、リスとレッサーパンダです。
                </p>
              </div>
            </div>
          </ScrollArea>

          {/* 右側の経歴セクション (ScrollArea適用) */}
          {/* min-h-0: flex 子要素が内容の高さまで伸びて親からはみ出す（=末尾が切れる）のを防ぐ */}
          <div className="md:col-span-2 flex flex-col min-w-0 lg:h-full lg:min-h-0">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 border-b-2 border-amber-500 pb-2">
              Career
            </h2>

            <ScrollArea className="pr-4 lg:flex-1 lg:min-h-0">
              <div className="border-l-2 border-amber-700 pl-6 space-y-8 sm:space-y-12 pb-10">
                {data.map((d, index) => (
                  <motion.div
                    key={index}
                    className="relative"
                    variants={itemVariants}
                  >
                    {/* タイムラインのマーカー */}
                    <div className="absolute -left-[33px] top-1.5 w-4 h-4 bg-amber-500 rounded-full border-2 border-[#1A0F00]" />

                    <h3
                      className={`${YasashisaFont.className} text-xl sm:text-2xl font-semibold`}
                    >
                      {d.company}
                    </h3>
                    <p className="text-sm sm:text-md text-amber-400 font-medium">
                      {d.role} ({d.period})
                    </p>
                    <p className="mt-2 text-amber-300 leading-relaxed whitespace-pre-wrap break-words">
                      {d.description}
                    </p>
                  </motion.div>
                ))}
              </div>
              <ScrollBar className="bg-amber-900/30" />
            </ScrollArea>
          </div>
        </motion.div>
      </motion.main>
    </div>
  );
};

export default AboutPage;
