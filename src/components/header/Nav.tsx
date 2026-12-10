"use client";

import { cn } from "@/lib/utils";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";

interface NavProps {
  className?: string;
  isHeaderVisible?: boolean;
  onDropdownChange?: (isOpen: boolean) => void;
}

const portfolioItems = [
  {
    key: "websiteDesign",
    href: "website-design",
  },
  {
    key: "networkImplementation",
    href: "network-implementation",
  },
  {
    key: "logoDesign",
    href: "logo-design",
  },
  {
    key: "stationeryDesign",
    href: "stationery-design",
  },
] as const;

const Nav = ({
  className,
  isHeaderVisible = true,
  onDropdownChange,
}: NavProps) => {
  const t = useTranslations("Header.Navigation");
  const locale = useLocale();
  const pathname = usePathname();

  const portfolioHovered = useRef(false);
  const portfolioFocused = useRef(false);

  const updateDropdown = () => {
    onDropdownChange?.(portfolioHovered.current || portfolioFocused.current);
  };

  const isPortfolioActive = pathname.startsWith(`/${locale}/portfolio/`);

  return (
    <nav>
      <ul
        className={cn(
          "flex items-center gap-x-7.25 ps-8 text-base xl:gap-x-8 2xl:gap-x-9 2xl:ps-20 2xl:text-lg ltr:ps-12 xl:rtl:ps-12",
          className,
        )}
      >
        {/* home */}
        <li>
          <Link
            className={cn(
              "hover:text-primary transition-all",
              pathname === `/${locale}` &&
                "dark:text-primary font-medium text-[#2B4C7E]",
            )}
            href={`/${locale}`}
          >
            {t("home")}
          </Link>
        </li>

        {/* whatWeDo */}
        <li>
          <Link
            className={cn(
              "hover:text-primary transition-all",
              pathname === `/${locale}/what-we-do` &&
                "dark:text-primary font-medium text-[#2B4C7E]",
            )}
            href={`/${locale}/what-we-do`}
          >
            {t("whatWeDo")}
          </Link>
        </li>

        {/* portfolio */}
        <li
          className="group relative"
          onMouseEnter={() => {
            portfolioHovered.current = true;
            updateDropdown();
          }}
          onMouseLeave={() => {
            portfolioHovered.current = false;
            updateDropdown();
          }}
          onFocus={() => {
            portfolioFocused.current = true;
            updateDropdown();
          }}
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget as Node | null)
            ) {
              portfolioFocused.current = false;
              updateDropdown();
            }
          }}
        >
          <span
            tabIndex={0}
            className={cn(
              "group-hover:text-primary flex cursor-pointer items-center gap-x-1.25 whitespace-nowrap transition-colors",
              isPortfolioActive &&
                "dark:text-primary font-medium text-[#2B4C7E]",
            )}
          >
            {t("portfolio")}

            <ChevronDown className="size-4.5 rtl:mt-px ltr:mt-0.5 transition-transform duration-300 group-focus-within:rotate-180 group-hover:rotate-180" />
          </span>

          {/* portfolio dropdown */}
          <div
            className={cn(
              "invisible absolute -start-1 top-full z-50 min-w-64 translate-y-2 pt-4 opacity-0 transition-all duration-200 rtl:translate-x-6",
              isHeaderVisible
                ? "group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                : "pointer-events-none invisible opacity-0",
            )}
          >
            <ul className="border-border-secondary bg-secondary-bg flex flex-col gap-y-1 rounded-xl border p-2 shadow-lg">
              {portfolioItems.map(({ key }) => (
                <li key={key}>
                  <span
                    aria-disabled="true"
                    className="hover:bg-primary/10 hover:text-primary block cursor-default rounded-lg px-4 py-3 text-sm whitespace-nowrap transition-colors 2xl:text-base"
                  >
                    {t(`portfolioItems.${key}`)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </li>

        {/* about us */}
        <li>
          <Link
            className={cn(
              "hover:text-primary transition-all",
              pathname === `/${locale}/aboutUs` &&
                "dark:text-primary font-medium text-[#2B4C7E]",
            )}
            href={`/${locale}/aboutUs`}
          >
            {t("aboutUs")}
          </Link>
        </li>

        {/* contact us */}
        <li>
          <Link
            className={cn(
              "hover:text-primary transition-all",
              pathname === `/${locale}/contact-us` &&
                "dark:text-primary font-medium text-[#2B4C7E]",
            )}
            href={`/${locale}/contact-us`}
          >
            {t("contactUs")}
          </Link>
        </li>

        {/* blog */}
        <li>
          <Link
            className={cn(
              "hover:text-primary transition-all",
              pathname === `/${locale}/blogs` &&
                "dark:text-primary font-medium text-[#2B4C7E]",
            )}
            href={`/${locale}/blogs`}
          >
            {t("blog")}
          </Link>
        </li>

        {/* project start */}
        <li>
          <Link
            className={cn(
              "hover:text-primary transition-all",
              pathname === `/${locale}/project-start` &&
                "dark:text-primary font-medium text-[#2B4C7E]",
            )}
            href={`/${locale}/project-start`}
          >
            {t("projectStart")}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
