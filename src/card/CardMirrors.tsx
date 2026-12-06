import { t } from "../i18n";
import type { AppState, Card } from "../model";
import { BoardSwatch } from "../ui/BoardSwatch";
import { Button } from "../ui/Button";
import { Hint } from "../ui/Hint";
import { Icon } from "../ui/Icon";
import { detailSectionClass } from "./cardLook";
import { DetailTitle } from "./DetailTitle";

/**
 * The card's mirrors: each as a row with its board's color, board and list, opening that card; and a button to stop
 * mirroring.
 */
export function CardMirrors({
  mirrors,
  state,
  onNavigateCard,
  onUnlink,
}: {
  mirrors: Card[];
  state: AppState;
  onNavigateCard: (target: Card) => void;
  onUnlink: () => void;
}) {
  return (
    <section className={detailSectionClass} aria-label={t("mirrors.title")}>
      <DetailTitle icon="mirror">
        {t("mirrors.title")}
        <span className="rounded-full bg-surface-sunken px-2 text-[12px] font-semibold text-ink-subtle">
          {mirrors.length}
        </span>
      </DetailTitle>
      <Hint className="mt-0 mb-2">{t("mirrors.hint")}</Hint>
      <ul className="m-0 mb-2 grid list-none gap-1.5 p-0">
        {mirrors.map((mirror) => {
          const board = state.boards.find((item) => item.id === mirror.boardId);
          const list = state.lists.find((item) => item.id === mirror.listId)?.name ?? "";
          return (
            <li key={mirror.id}>
              <button
                type="button"
                className="flex w-full cursor-pointer items-center gap-3 rounded-md border border-line bg-white px-3 py-2 text-left hover:bg-surface-sunken"
                onClick={() => onNavigateCard(mirror)}
                aria-label={t("mirrors.where", { board: board?.name ?? "", list })}
              >
                {board && <BoardSwatch board={board} />}
                <span className="grid min-w-0 flex-1">
                  <strong className="truncate text-[14px] text-ink">{board?.name}</strong>
                  <span className="truncate text-[12px] text-ink-subtle">{list}</span>
                </span>
                <Icon name="external" className="size-4 flex-none text-ink-subtle" />
              </button>
            </li>
          );
        })}
      </ul>
      <Button variant="secondary" size="sm" onClick={onUnlink}>
        {t("mirrors.unlink")}
      </Button>
    </section>
  );
}
