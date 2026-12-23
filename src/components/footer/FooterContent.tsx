"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function FooterContent() {
  const locale = useLocale();
  const isRtl = locale === "fa";
  const t = useTranslations("Footer");

  const socialIconClassName = "size-7 object-contain";

  return (
    <div className={cn("flex flex-col", isRtl && "text-right")}>
      {/* title */}
      <div className="s:text-[40px] s:mb-12 mb-10 text-[32px] font-medium xl:mb-22 2xl:mb-40 2xl:text-[48px]">
        {t("title")}
      </div>

      {/* links */}
      <div className="s:grid s:w-120 s:grid-cols-2 flex flex-col pe-4 text-xl xl:w-135 xl:text-[22px] 2xl:w-150 2xl:text-2xl">
        <div className="s:mb-0 s:gap-y-7 mb-6 flex flex-col gap-y-6 xl:gap-y-8">
          <Link className="footer-link" href={`/${locale}/what-we-do`}>
            {t("links.whatWeDo")}
          </Link>

          <Link className="footer-link" href={`/${locale}/aboutUs`}>
            {t("links.aboutUs")}
          </Link>

          <Link className="footer-link" href={`/${locale}/blogs`}>
            {t("links.blog")}
          </Link>

          <Link className="footer-link" href={`/${locale}/project-start`}>
            {t("links.projectStart")}
          </Link>
        </div>

        <div className="s:gap-y-7 flex flex-col gap-y-6 xl:gap-y-8">
          <Link className="footer-link" href={`/${locale}/contact-us`}>
            {t("links.conatctUs")}
          </Link>

          <Link className="footer-link" href={`/${locale}/talent`}>
            {t("links.talent")}
          </Link>
        </div>
      </div>

      {/* socials */}
      <div className="s:mt-15 mt-10 mb-7.5 flex items-center gap-x-3 xl:mt-20 xl:mb-10">
        <Link href="mailto:info@atihooshbonyan.com" aria-label="Email">
          <Image
            src="/socials/1.png"
            alt="Email"
            width={28}
            height={28}
            className={socialIconClassName}
          />
        </Link>

        <Link
          href="https://t.me/atihooshbonyanco"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Telegram"
        >
          <Image
            src="/socials/2.png"
            alt="Telegram"
            width={28}
            height={28}
            className={socialIconClassName}
          />
        </Link>

        <Link
          href="https://www.instagram.com/atihooshbonyan?igsh=dHdvbHdkcXNiZGRn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <Image
            src="/socials/3.png"
            alt="Instagram"
            width={28}
            height={28}
            className={socialIconClassName}
          />
        </Link>

        <Link
          href="https://www.linkedin.com/in/ati-hooshbonyan?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Image
            src="/socials/4.png"
            alt="LinkedIn"
            width={28}
            height={28}
            className={socialIconClassName}
          />
        </Link>

        <Link
          href="https://ble.ir/Atihooshbonyan_co"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bale"
        >
          <Image
            src="/socials/5.png"
            alt="Bale"
            width={28}
            height={28}
            className={socialIconClassName}
          />
        </Link>
      </div>

      <div className="text-lg">{t("copyright")}</div>
    </div>
  );
}
