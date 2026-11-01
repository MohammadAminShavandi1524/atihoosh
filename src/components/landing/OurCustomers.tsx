"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Companies from "./Companies";

const OurCustomers = () => {
  const t = useTranslations("HomePage.OurCustomersSection");
  const locale = useLocale();
  const isEn = locale === "en";

  const hoverVariants = {
    hover: {
      scale: 1.08,
    },
  };

  const hoverTransition = {
    duration: 0.35,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  const cardClassName =
    "bg-background flex min-w-[240px] flex-col items-center gap-y-2 px-2 s:gap-y-4 s:py-4 md:gap-y-6";

  const labelClassName =
    "text-muted-foreground s:text-lg whitespace-nowrap text-center text-base leading-relaxed font-medium";

  return (
    <div className="border-t-border mlg:mt-14 mlg:pt-14 mt-14 border-t pt-8 lg:mt-14 lg:pt-10 xl:mt-14 xl:pt-12 2xl:mt-16 2xl:pt-13">
      <div className="xss:px-7 flex w-full flex-col items-center px-5 md:px-10 lg:px-3 xl:px-14 2xl:px-24">
        {/* Title */}
        <div className="s:text-[30px] s:mb-8 xss:text-[28px] mt-4 mb-8 text-center text-[26px] leading-relaxed font-medium sm:text-[34px] md:mb-10 xl:mb-14 xl:text-[34px] 2xl:mb-16 2xl:text-[36px]">
          {t("badge")}
        </div>

        {/* Companies */}
        <div className=" grid w-full max-w-[1200px] 2xl:max-w-[1400px] grid-cols-[minmax(240px,1fr)]   gap-y-8 md:grid-cols-[repeat(2,minmax(240px,1fr))] lg:grid-cols-[repeat(4,minmax(240px,1fr))]">
          {/* Ati Abzar Pishro */}
          <div className="min-w-[240px] [&_span]:whitespace-nowrap">
            <Companies />
          </div>

          {/* Ati Sanat Gostar Pouya */}
          <Link
            href="https://atisanatco.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block min-w-[240px]"
          >
            <motion.div
              initial={false}
              whileHover="hover"
              className={`${cardClassName} cursor-pointer`}
            >
              <div className="flex h-[105px] w-full shrink-0 items-center justify-center">
                <motion.div
                  variants={hoverVariants}
                  transition={hoverTransition}
                  className="s:h-12 s:w-[180px] relative h-10 w-[150px]"
                >
                  <Image
                    src="/atisanat.png"
                    alt={isEn ? "Ati Sanat Gostar Pouya" : "آتی صنعت گستر پویا"}
                    fill
                    sizes="180px"
                    className="object-contain"
                  />
                </motion.div>
              </div>

              <span className={labelClassName}>
                {isEn ? "Ati Sanat Gostar Pouya" : "آتی صنعت گستر پویا"}
              </span>
            </motion.div>
          </Link>

          {/* Rcut */}
          <Link
            href="https://rcuting.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block min-w-[240px]"
          >
            <motion.div
              initial={false}
              whileHover="hover"
              className={`${cardClassName} cursor-pointer`}
            >
              <div className="flex h-[105px] w-full shrink-0 items-center justify-center">
                <motion.div
                  variants={hoverVariants}
                  transition={hoverTransition}
                  className="s:h-[91px] s:w-[130px] relative h-[84px] w-[120px]"
                >
                  <Image
                    src="/rcut22.webp"
                    alt={isEn ? "Rcut Online Store" : "فروشگاه اینترنتی آرکات"}
                    fill
                    sizes="130px"
                    className="object-contain"
                  />
                </motion.div>
              </div>

              <span className={labelClassName}>
                {isEn ? "Rcut Online Store" : "فروشگاه اینترنتی آرکات"}
              </span>
            </motion.div>
          </Link>

          {/* Doroud */}
          <motion.div
            initial={false}
            whileHover="hover"
            className={cardClassName}
          >
            <div className="flex h-[105px] w-full shrink-0 items-center justify-center">
              <motion.div
                variants={hoverVariants}
                transition={hoverTransition}
                className="relative h-[115px] w-[115px]"
              >
                <Image
                  src="/dorod.webp"
                  alt={isEn ? "Aseman Nama Doroud" : "آسمان نمای دورود"}
                  fill
                  sizes="115px"
                  className="object-contain"
                />
              </motion.div>
            </div>

            <span className={labelClassName}>
              {isEn ? "Aseman Nama Doroud" : "آسمان نمای دورود"}
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default OurCustomers;
