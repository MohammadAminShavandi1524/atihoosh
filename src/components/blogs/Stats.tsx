"use client";

import StatRow from "./StatRow";
import { useTranslations } from "next-intl";

interface StatsProps {
  articlesPublished: number;
  topicsCovered: number;
  loading: boolean;
}

const Stats = ({ articlesPublished, topicsCovered, loading }: StatsProps) => {
  const t = useTranslations("Blogs.Stats");

  return (
    <div className="flex w-full justify-center">
      <div className="bg-border grid w-fit max-w-[420px] grid-cols-2 gap-px overflow-hidden rounded-xl lg:flex lg:max-w-none lg:rounded-none">
        <StatRow
          number={loading ? "—" : String(articlesPublished)}
          label={t("articlesPublished")}
        />

        <StatRow
          number={loading ? "—" : String(topicsCovered)}
          label={t("topicsCovered")}
        />

        <StatRow number="2026" label={t("latestEdition")} />

        <StatRow number="~6 min" label={t("avgReadTime")} />
      </div>
    </div>
  );
};

export default Stats;
