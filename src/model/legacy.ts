import type { AppState } from "./index";

/** Returns the state with fields of earlier versions converted; the same object when there are none. */
export function migrateLegacyState<T extends AppState>(state: T): T {
  return migrateCompleted(migrateArchived(state));
}

/**
 * Earlier versions could mark a card complete, by hand or with an automation rule, and repeat its due date on
 * completion, and could put stickers on a card. Both are gone: the card fields and the rules are dropped (sticker
 * images are no longer referenced, so backups and sync leave them out). As with archiving, no revision is recorded.
 */
export function migrateCompleted<T extends AppState>(state: T): T {
  const legacyCard = (card: object) => "completed" in card || "dueRepeat" in card || "stickers" in card;
  const legacyRule = (rule: { action: string }) => rule.action === "complete";
  const cards = state.cards.some(legacyCard);
  const rules = state.boards.some((board) => board.automationRules?.some(legacyRule));
  if (!cards && !rules) return state;
  return {
    ...state,
    cards: cards
      ? state.cards.map((card) => {
          if (!legacyCard(card)) return card;
          const { completed, dueRepeat, stickers, ...rest } = card as typeof card & {
            completed?: boolean;
            dueRepeat?: unknown;
            stickers?: unknown;
          };
          return rest;
        })
      : state.cards,
    boards: rules
      ? state.boards.map((board) =>
          board.automationRules?.some(legacyRule)
            ? { ...board, automationRules: board.automationRules.filter((rule) => !legacyRule(rule)) }
            : board,
        )
      : state.boards,
  };
}

type Archivable = { id: string; archived?: boolean; deletedAt?: string; deletedBatch?: string };

/** Moves items archived by earlier versions (or closed in Trello) into the trash; the same array when there are none. */
function trashArchived<T extends Archivable>(items: T[], now: string): T[] {
  if (!items.some((item) => "archived" in item)) return items;
  return items.map((item) => {
    if (!("archived" in item)) return item;
    const { archived, ...rest } = item;
    return (archived && !rest.deletedAt ? { ...rest, deletedAt: now, deletedBatch: `archived-${item.id}` } : rest) as T;
  });
}

/**
 * Earlier versions could archive workspaces, boards, lists and cards. Archiving is gone: archived items move to the
 * trash, where they can be restored for 30 days. No revision is recorded, so devices that migrate the same item do
 * not conflict.
 */
export function migrateArchived<T extends AppState>(state: T, now = new Date().toISOString()): T {
  const workspaces = trashArchived(state.workspaces, now);
  const boards = trashArchived(state.boards, now);
  const lists = trashArchived(state.lists, now);
  const cards = trashArchived(state.cards, now);
  const rules = (boards as Array<(typeof boards)[number]>).some((board) =>
    board.automationRules?.some((rule) => (rule.action as string) === "archive"),
  );
  if (
    workspaces === state.workspaces &&
    boards === state.boards &&
    lists === state.lists &&
    cards === state.cards &&
    !rules
  )
    return state;
  return {
    ...state,
    workspaces,
    boards: rules
      ? boards.map((board) =>
          board.automationRules?.some((rule) => (rule.action as string) === "archive")
            ? {
                ...board,
                automationRules: board.automationRules.map((rule) =>
                  (rule.action as string) === "archive" ? { ...rule, action: "trash" as const } : rule,
                ),
              }
            : board,
        )
      : boards,
    lists,
    cards,
  };
}
