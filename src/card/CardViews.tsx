import { formatDateTime, t } from "../i18n";
import type { ViewStats } from "../model/views";
import { viewAge } from "../model/viewText";
import { detailSectionClass } from "./cardLook";
import { DetailTitle } from "./DetailTitle";

/**
 * Who opened the card and when, like the "Card Views" panel of Trello's view-counting Power-Ups: totals and each
 * person's views. Views of every synced device count.
 */
export function CardViews({ stats }: { stats: ViewStats }) {
  return (
    <section className={detailSectionClass} aria-label={t("views.cardViews")}>
      <DetailTitle icon="eye">{t("views.cardViews")}</DetailTitle>
      <p className="mt-0 mb-3 text-[14px] text-ink-subtle">
        {t("views.viewCount", { count: stats.total })} · {t("views.peopleCount", { count: stats.unique })}
        {stats.lastAt && ` · ${t("views.lastViewedBy", { time: viewAge(stats.lastAt), name: stats.lastBy ?? "" })}`}
      </p>
      <ul className="m-0 grid list-none gap-1 p-0 text-[14px]">
        {stats.viewers.map((viewer) => (
          <li key={viewer.name} className="flex items-center gap-2">
            <span className="grid size-6 flex-none place-items-center rounded-full bg-line text-[10px] font-bold">
              {viewer.name.slice(0, 2).toUpperCase()}
            </span>
            <span className="min-w-0 flex-1 truncate">{viewer.name}</span>
            <span className="text-ink-subtle" title={formatDateTime(viewer.lastAt)}>
              {t("views.viewCount", { count: viewer.count })} · {viewAge(viewer.lastAt)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
