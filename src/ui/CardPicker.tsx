import { Input } from "./Field";
import { useDeferredValue, useState } from "react";
import type { Card } from "../model";
import { t } from "../i18n";

const resultClass =
  "cursor-pointer rounded-sm border-0 bg-transparent px-1.5 py-1 text-left text-ink hover:bg-brand-soft focus:bg-brand-soft";

const shown = 12;

/**
 * Search box over many cards; shows the first few matches, and more as the list is scrolled, so huge boards stay fast. `accepts`, a costlier test,
 * runs only on name matches until enough are found. `className` adds layout only.
 */
export function CardPicker({
  candidates,
  label,
  className,
  describe = (card) => card.name,
  accepts,
  onPick,
}: {
  candidates: Card[];
  label: string;
  className?: string;
  describe?: (card: Card) => string;
  accepts?: (card: Card) => boolean;
  onPick: (card: Card) => void;
}) {
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(shown);
  // Typing stays responsive while the matches of a long list are found.
  const needle = useDeferredValue(query).trim().toLocaleLowerCase();
  const matches: Card[] = [];
  for (const item of candidates) {
    if (matches.length === limit) break;
    if ((!needle || item.name.toLocaleLowerCase().includes(needle)) && (!accepts || accepts(item))) matches.push(item);
  }
  return (
    <div className={className ? `flex flex-col gap-1.5 ${className}` : "flex flex-col gap-1.5"}>
      <Input
        size="sm"
        type="search"
        autoFocus
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setLimit(shown);
        }}
        placeholder={t("ui.findCard")}
        aria-label={label}
      />
      <div
        className="flex max-h-[220px] flex-col overflow-auto"
        role="listbox"
        aria-label={t("ui.pickerResults", { label })}
        // More matches load once the list is scrolled to its end.
        onScroll={(event) => {
          const list = event.currentTarget;
          if (matches.length === limit && list.scrollTop + list.clientHeight >= list.scrollHeight - 24)
            setLimit(limit + shown);
        }}
      >
        {matches.map((item) => (
          <button
            className={resultClass}
            role="option"
            aria-selected={false}
            key={item.id}
            onClick={() => onPick(item)}
          >
            {describe(item)}
          </button>
        ))}
        {!matches.length && <small>{t("ui.noMatches")}</small>}
      </div>
    </div>
  );
}
