"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Check, ImageIcon } from "lucide-react";

interface WWOCardProps {
  title: string;
  subtitle: string;
  description: string;
  services: string[];
  imageSrc?: string;
  reverse?: boolean;
  className?: string;
  imageClassName?: string;
  contentClassName?: string;
  servicesClassName?: string;
}

const WWOCard = ({
  title,
  subtitle,
  description,
  services,
  imageSrc,
  reverse = false,
  className,
  imageClassName,
  contentClassName,
  servicesClassName,
}: WWOCardProps) => {
  return (
    <article
      className={cn(
        "grid w-full grid-cols-1 items-start gap-y-7 sm:gap-y-9 lg:grid-cols-2 lg:gap-x-10 xl:gap-x-14 2xl:gap-x-20",
        className,
      )}
    >
      {/* Sticky image wrapper */}
      <div
        className={cn(
          "w-full self-start lg:sticky lg:top-[var(--header-offset,130px)] lg:transition-[top] lg:duration-300",
          reverse ? "lg:order-1" : "lg:order-2",
        )}
      >
        {/* Image */}
        <div
          className={cn(
            "border-border bg-secondary-bg relative aspect-[1328/800] w-full overflow-hidden rounded-2xl border",
            imageClassName,
          )}
        >
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={title}
              fill
              sizes="(max-width: 1023px) 90vw, (max-width: 1535px) 45vw, 800px"
              className="object-contain"
            />
          ) : (
            <div className="bg-primary/5 absolute inset-0 flex flex-col items-center justify-center gap-y-4">
              <ImageIcon className="text-primary/40 size-12 stroke-1 sm:size-16" />

              <span className="text-muted-foreground text-sm">1328 × 800</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div
        className={cn(
          "flex min-w-0 flex-col gap-y-4 sm:gap-y-5 xl:gap-y-6",
          reverse ? "lg:order-2" : "lg:order-1",
          contentClassName,
        )}
      >
        {/* Title */}
        <h3 className="text-[24px] leading-[1.4] font-semibold sm:text-[28px] lg:text-[30px] xl:text-[34px] 2xl:text-[38px]">
          {title}
        </h3>

        {/* Subtitle */}
        <h4 className="text-primary text-lg leading-[1.6] font-semibold sm:text-xl xl:text-2xl">
          {subtitle}
        </h4>

        {/* Description */}
        <p className="text-foreground/80 text-justify text-[15px] leading-[1.95] sm:text-base md:text-[17px] xl:text-lg 2xl:text-[19px]">
          {description}
        </p>

        {/* Services list */}
        {services.length > 0 && (
          <div className="border-border-secondary/30 border-t pt-5 sm:pt-6">
            <ul
              className={cn(
                "grid grid-cols-1 gap-x-5 gap-y-3 sm:gap-y-4",
                servicesClassName,
              )}
            >
              {services.map((service, index) => (
                <li key={index} className="flex items-start gap-x-3">
                  <span className="bg-primary/10 text-primary mt-1 flex size-5 shrink-0 items-center justify-center rounded-full sm:size-6">
                    <Check
                      aria-hidden="true"
                      className="size-3 stroke-2 sm:size-3.5"
                    />
                  </span>

                  <span className="text-foreground/90 text-[15px] leading-[1.8] sm:text-base xl:text-[17px] 2xl:text-lg">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
};

export default WWOCard;
