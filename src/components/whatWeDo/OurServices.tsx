"use client";

import { useTranslations } from "next-intl";
import WWOCard from "./WWOCard";
import { cn } from "@/lib/utils";

interface OurServicesProps {}

interface ServiceConfig {
  key: string;
  imageSrc?: string;
  className?: string;
  imageClassName?: string;
  contentClassName?: string;
  servicesClassName?: string;
}

const serviceItems: ServiceConfig[] = [
  {
    key: "website",
    imageSrc: "/whatWeDo/1.webp",
  },
  {
    key: "enterpriseSoftware",
    imageSrc: "/whatWeDo/2.webp",
  },
  {
    key: "network",
    imageSrc: "/whatWeDo/3.webp",
  },
  {
    key: "visualIdentity",
    imageSrc: "/whatWeDo/4.webp",
  },
  {
    key: "hardware",
    imageSrc: "/whatWeDo/5.webp",
  },
];

const OurServices = ({}: OurServicesProps) => {
  const t = useTranslations("whatWeDo.services");

  return (
    <section className="w90 mt-12 flex flex-col px-0 sm:px-4 md:mt-20 md:px-8 lg:px-16 xl:px-24">
      {/* Heading */}
      <h2 className="xss:text-[26px] xs:text-[24px] xs:leading-[1.35] mb-8 text-[24px] leading-[1.2] sm:text-[28px] md:mb-10 md:text-[32px] lg:text-[36px] xl:mb-12 xl:text-[40px]">
        {t("sectionHeading")}
      </h2>

      {/* Services */}
      <div className="flex flex-col">
        {serviceItems.map((item, index) => {
          const key = `cards.${item.key}`;

          const services = t.raw(`${key}.items`) as string[];

          return (
            <div
              key={item.key}
              className={cn(
                "border-border-secondary/30",
                index !== 0 &&
                  "border-t pt-10 sm:pt-12 md:pt-16 xl:pt-20 2xl:pt-24",
                index !== serviceItems.length - 1 &&
                  "pb-10 sm:pb-12 md:pb-16 xl:pb-20 2xl:pb-24",
              )}
            >
              <WWOCard
                title={t(`${key}.title`)}
                subtitle={t(`${key}.subtitle`)}
                description={t(`${key}.description`)}
                services={services}
                imageSrc={item.imageSrc}
                reverse={index % 2 !== 0}
                className={item.className}
                imageClassName={item.imageClassName}
                contentClassName={item.contentClassName}
                servicesClassName={item.servicesClassName}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OurServices;
