"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";

import GetNewArticle from "@/components/blogs/GetNewArticle";
import HeroSection from "@/components/blogs/HeroSection";
import LatestBlogs, { type LatestBlog } from "@/components/blogs/LatestBlogs";

interface pageProps {}

const page = ({}: pageProps) => {
  const locale = useLocale();

  const [blogs, setBlogs] = useState<LatestBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError(false);
        setBlogs([]);

        const res = await fetch(`/api/blogs/latest?lang=${locale}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("Failed to fetch blogs");
        }

        const data = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid blogs response");
        }

        if (!controller.signal.aborted) {
          setBlogs(data);
        }
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error("FETCH LATEST BLOGS ERROR =>", error);
        setError(true);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchBlogs();

    return () => controller.abort();
  }, [locale]);

  const articlesPublished = blogs.length;

  const topicsCovered = new Set(
    blogs
      .map((blog) => blog.category?.id)
      .filter((id) => typeof id === "number"),
  ).size;

  return (
    <div className="headerPadding">
      <HeroSection
        articlesPublished={articlesPublished}
        topicsCovered={topicsCovered}
        loading={loading || error}
      />

      <LatestBlogs blogs={blogs} />

      <GetNewArticle />
    </div>
  );
};

export default page;
