"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";

import Companies from "./Companies";

const OurCustomers = () => {
  const t = useTranslations("HomePage.OurCustomersSection");
  const locale = useLocale();
  const isEn = locale === "en";

  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: isEn ? "ltr" : "rtl",
    loop: true,
    align: "start",
    slidesToScroll: 1,
    dragFree: false,
    breakpoints: {
      "(min-width: 48rem)": {
        active: false,
      },
    },
  });

  useEffect(() => {
    if (!emblaApi) return;

    const mediaQuery = window.matchMedia("(min-width: 48rem)");

    let interval: ReturnType<typeof setInterval> | undefined;

    const stopAutoplay = () => {
      if (interval !== undefined) {
        clearInterval(interval);
        interval = undefined;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();

      if (mediaQuery.matches) return;

      interval = setInterval(() => {
        emblaApi.scrollNext();
      }, 4000);
    };

    startAutoplay();

    emblaApi.on("pointerDown", stopAutoplay);
    emblaApi.on("pointerUp", startAutoplay);

    mediaQuery.addEventListener("change", startAutoplay);

    return () => {
      stopAutoplay();

      emblaApi.off("pointerDown", stopAutoplay);
      emblaApi.off("pointerUp", startAutoplay);

      mediaQuery.removeEventListener("change", startAutoplay);
    };
  }, [emblaApi]);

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
    "bg-background flex min-w-0 flex-col items-center gap-y-2 px-2 s:gap-y-4 s:py-4 md:min-w-[240px] md:gap-y-6";

  const labelClassName =
    "text-muted-foreground text-center text-sm leading-relaxed font-medium s:text-lg md:whitespace-nowrap";

  const slideClassName = "min-w-0 shrink-0 grow-0 basis-1/2 md:min-w-[240px]";

  return (
    <div className="border-t-border mlg:mt-14 mlg:pt-14 mt-14 border-t pt-8 lg:mt-14 lg:pt-10 xl:mt-14 xl:pt-12 2xl:mt-16 2xl:pt-13">
      <div className="xss:px-7 flex w-full flex-col items-center px-5 md:px-10 lg:px-3 xl:px-14 2xl:px-24">
        {/* Title */}
        <div className="s:text-[30px] s:mb-8 xss:text-[28px] mt-4 mb-8 text-center text-[26px] leading-relaxed font-medium sm:text-[34px] md:mb-10 xl:mb-14 xl:text-[34px] 2xl:mb-16 2xl:text-[36px]">
          {t("badge")}
        </div>

        {/* Companies */}
        <div
          ref={emblaRef}
          dir={isEn ? "ltr" : "rtl"}
          className="w-full max-w-[1200px] overflow-hidden md:overflow-visible 2xl:max-w-[1400px]"
        >
          <div className="flex touch-pan-y md:grid md:grid-cols-[repeat(2,minmax(240px,1fr))] md:gap-y-8 lg:grid-cols-[repeat(4,minmax(240px,1fr))]">
            {/* Ati Abzar Pishro */}
            <div
              className={`${slideClassName} [&_span]:text-center max-md:[&_span]:text-sm md:[&_span]:whitespace-nowrap`}
            >
              <Companies />
            </div>

            {/* Ati Sanat Gostar Pouya */}
            <Link
              href="https://atisanatco.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={`block ${slideClassName}`}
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
                    className="s:h-12 s:w-[180px] relative h-10 w-[150px] shrink-0"
                  >
                    <Image
                      src="/atisanat.png"
                      alt={
                        isEn ? "Ati Sanat Gostar Pouya" : "آتی صنعت گستر پویا"
                      }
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
              className={`block ${slideClassName}`}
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
                    className="s:h-[91px] s:w-[130px] relative h-[84px] w-[120px] shrink-0"
                  >
                    <Image
                      src="/rcut22.webp"
                      alt={
                        isEn ? "Rcut Online Store" : "فروشگاه اینترنتی آرکات"
                      }
                      fill
                      sizes="130px"
                      className="object-contain"
                    />
                  </motion.div>
                </div>

                <span className={labelClassName}>
                  {isEn ? "Rcut" : "آرکات"}
                </span>
              </motion.div>
            </Link>

            {/* Doroud */}
            <motion.div
              initial={false}
              whileHover="hover"
              className={`${cardClassName} ${slideClassName}`}
            >
              <div className="flex h-[105px] w-full shrink-0 items-center justify-center">
                <motion.div
                  variants={hoverVariants}
                  transition={hoverTransition}
                  className="relative h-[115px] w-[115px] shrink-0"
                >
                  <Image
                    src="/aseman_logo.webp"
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
    </div>
  );
};

export default OurCustomers;
