"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useMobileSidebar } from "@/components/ui/mobile-sidebar";

const portfolioItems = [
  "websiteDesign",
  "networkImplementation",
  "logoDesign",
  "stationeryDesign",
] as const;

const MobileMenuNav = () => {
  const locale = useLocale();
  const t = useTranslations("Header.Navigation");
  const tFooter = useTranslations("Footer");
  const { setOpen } = useMobileSidebar();

  const [portfolioOpen, setPortfolioOpen] = useState(false);

  const links = [
    {
      title: t("aboutUs"),
      href: "/aboutUs",
    },
    {
      title: t("blog"),
      href: "/blogs",
    },
    {
      title: t("projectStart"),
      href: "/project-start",
    },
    {
      title: t("contactUs"),
      href: "/contact-us",
    },
    {
      title: tFooter("links.talent"),
      href: "/talent",
    },
  ];

  return (
    <nav className="flex flex-col gap-y-2">
      {/* What we do */}
      <Link
        href={`/${locale}/what-we-do`}
        onClick={() => setOpen(false)}
        className="text-foreground hover:text-primary rounded-lg px-3 py-3 text-lg transition-colors"
      >
        {t("whatWeDo")}
      </Link>

      {/* Portfolio */}
      <div>
        <button
          type="button"
          aria-expanded={portfolioOpen}
          aria-controls="mobile-portfolio-menu"
          onClick={() => setPortfolioOpen((prev) => !prev)}
          className={cn(
            "text-foreground hover:text-primary flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-3 text-lg transition-colors",
            portfolioOpen && "text-primary",
          )}
        >
          <span>{t("portfolio")}</span>

          <ChevronDown
            className={cn(
              "size-5 transition-transform duration-300",
              portfolioOpen && "rotate-180",
            )}
          />
        </button>

        {/* Portfolio submenu */}
        <div
          id="mobile-portfolio-menu"
          inert={!portfolioOpen}
          className={cn(
            "grid transition-all duration-300 ease-in-out",
            portfolioOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <ul className="border-border-secondary ms-3 mt-2 mb-2 flex flex-col gap-y-1 border-s ps-3">
              {portfolioItems.map((key) => (
                <li key={key}>
                  <span
                    aria-disabled="true"
                    className="text-foreground hover:text-primary hover:bg-primary/10 block cursor-default rounded-lg px-3 py-3 text-base transition-colors"
                  >
                    {t(`portfolioItems.${key}`)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Other navigation links */}
      {links.map((item) => (
        <Link
          key={item.href}
          href={`/${locale}${item.href}`}
          onClick={() => setOpen(false)}
          className="text-foreground hover:text-primary rounded-lg px-3 py-3 text-lg transition-colors"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
};

export default MobileMenuNav;
