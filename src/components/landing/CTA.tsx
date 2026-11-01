"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { cn } from "@/lib/utils";

const CTA = () => {
  const t = useTranslations("HomePage.CTASection");
  const locale = useLocale();
  const isFa = locale === "fa";

  return (
    <div className="mlg:mt-24 3xl:mt-46 mt-16 flex w-full flex-col items-center px-6 sm:mt-18 sm:px-8 md:mt-20 lg:mt-30 xl:mt-36 2xl:mt-42">
      {/* Title */}
      <div className="font-space s:text-[48px] mlg:mb-7 mlg:text-[72px] 3xl:mb-11 3xl:text-[112px] mb-6 text-center text-[42px] leading-snug font-semibold sm:mb-5 sm:text-[56px] md:mb-6 md:text-[64px] lg:mb-8 lg:text-[80px] xl:mb-9 xl:text-[92px] 2xl:mb-10 2xl:text-[104px]">
        <span className={cn(isFa && "text-primary")}>{t("title.part1")}</span>

        <span className={cn(!isFa && "text-primary")}>{t("title.part2")}</span>

        <span>{t("title.part3")}</span>
      </div>

      {/* Description — 400px and above */}
      <div className="font-playfair xss:flex s:text-[20px] mlg:mb-9 mlg:text-[28px] 3xl:mb-14 3xl:text-[38px] mb-6 hidden flex-col items-center text-center text-[18px] leading-relaxed sm:mb-7 sm:text-[22px] md:mb-8 md:text-[24px] lg:mb-10 lg:text-[30px] xl:mb-12 xl:text-[34px] 2xl:mb-13 2xl:text-[36px]">
        <span>{t("description.line1")}</span>
        <span>{t("description.line2")}</span>
      </div>

      {/* Description — below 400px */}
      <div className="font-playfair xss:hidden mb-6 text-center text-[18px] leading-relaxed">
        {t("description.line1")} {t("description.line2")}
      </div>

      {/* Shiny button */}
      <Link
        href={`/${locale}/project-start`}
        className="cta-shiny group focus-visible:outline-custom-primary relative isolate inline-flex max-w-full items-center justify-center overflow-hidden rounded-full p-[2.3px] shadow-[0_0_20px_#1e9dbd55,0_0_45px_#1e9dbd26] hover:shadow-[0_0_28px_#1e9dbd88,0_0_60px_#1e9dbd40] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {/* Rotating border light */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <span className="cta-shiny-rotation absolute top-1/2 left-1/2 aspect-square w-[300%] -translate-x-1/2 -translate-y-1/2">
            <span className="cta-shiny-arc absolute inset-0 brightness-150" />
            <span className="cta-shiny-arc-hover absolute inset-0 brightness-150" />
          </span>
        </span>

        {/* Inner surface */}
        <span className="cta-shiny-surface s:px-[37px] s:py-[15px] relative z-10 inline-flex w-full items-center justify-center overflow-hidden rounded-full px-[33px] py-[13px] md:px-[40px] lg:px-[44px] lg:py-[16.5px] 2xl:px-[51.5px] 2xl:py-[18.5px]">
          {/* Grain */}
          <span
            aria-hidden="true"
            className="cta-shiny-grain pointer-events-none absolute inset-0"
          />

          {/* Inner glow */}
          <span
            aria-hidden="true"
            className="cta-shiny-glow pointer-events-none absolute inset-0 brightness-150"
          />

          {/* Label */}
          <span className="xss:text-[16.6px] s:text-[17.5px] mlg:text-[20.2px] 3xl:text-[24.8px] relative z-10 text-[15.6px] leading-normal font-medium sm:text-[18.4px] md:text-[19.3px] lg:text-[22px] xl:text-[23px] 2xl:text-[24px]">
            {t("button")}
          </span>
        </span>
      </Link>
    </div>
  );
};

export default CTA;
