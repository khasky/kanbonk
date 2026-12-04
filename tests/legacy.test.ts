import { describe, expect, it } from "vitest";
import { migrateLegacyState } from "../src/model/legacy";
import { ensureInbox } from "../src/model/inbox";
import { emptyState, mediaReferences, type AppState } from "../src/model";
import { mergeStates } from "../src/sync/sync";

describe("legacy state", () => {
  it("leaves a current state untouched", () => {
    const state = ensureInbox(emptyState(), "device-a");
    expect(migrateLegacyState(state)).toBe(state);
  });
});

describe("archive removal", () => {
  /** A state as earlier versions stored it, with `archived` flags and an "archive" automation rule. */
  function archivedState(): AppState {
    return {
      ...emptyState(),
      workspaces: [{ id: "w", name: "Work" }],
      boards: [
        {
          id: "b",
          workspaceId: "w",
          name: "Board",
          description: "",
          background: "#fff",
          starred: false,
          automationRules: [{ id: "r", listId: "l", action: "archive" }],
        },
      ],
      lists: [
        { id: "l", boardId: "b", name: "Open", position: 1, archived: false },
        { id: "old", boardId: "b", name: "Old", position: 2, archived: true },
      ],
      cards: [
        {
          id: "kept",
          boardId: "b",
          listId: "l",
          name: "Kept",
          description: "",
          position: 1,
          labelIds: [],
          checklists: [],
          comments: [],
          attachments: [],
        },
        {
          id: "gone",
          boardId: "b",
          listId: "l",
          name: "Gone",
          description: "",
          position: 2,
          labelIds: [],
          checklists: [],
          comments: [],
          attachments: [],
          archived: true,
        },
        {
          id: "both",
          boardId: "b",
          listId: "l",
          name: "Both",
          description: "",
          position: 3,
          labelIds: [],
          checklists: [],
          comments: [],
          attachments: [],
          archived: true,
          deletedAt: "2026-01-01T00:00:00.000Z",
          deletedBatch: "earlier",
        },
      ],
    } as unknown as AppState;
  }

  it("moves archived items into the trash, drops the flag and turns archive rules into trash rules", () => {
    const migrated = migrateLegacyState(archivedState());
    const now = migrated.lists.find((item) => item.id === "old")?.deletedAt;
    expect(now).toBeTruthy();
    expect(migrated.lists.find((item) => item.id === "old")).toMatchObject({ deletedBatch: "archived-old" });
    expect(migrated.cards.find((item) => item.id === "gone")).toMatchObject({
      deletedAt: now,
      deletedBatch: "archived-gone",
    });
    expect(migrated.cards.find((item) => item.id === "both")).toMatchObject({
      deletedAt: "2026-01-01T00:00:00.000Z",
      deletedBatch: "earlier",
    });
    expect(migrated.cards.find((item) => item.id === "kept")?.deletedAt).toBeUndefined();
    expect([...migrated.lists, ...migrated.cards].some((item) => "archived" in item)).toBe(false);
    expect(migrated.boards[0].automationRules?.[0].action).toBe("trash");
    expect(migrated.revisions).toEqual([]);
    const clean = migrateLegacyState(emptyState());
    expect(migrateLegacyState(clean)).toBe(clean);
  });

  it("drops the stickers of cards saved before stickers were removed, and their images from the media", () => {
    const card = {
      id: "sticky",
      boardId: "b",
      listId: "l",
      name: "Note",
      description: "",
      position: 1,
      labelIds: [],
      checklists: [],
      comments: [],
      attachments: [],
      stickers: ["⭐", { imageId: "sticker-1", name: "icon.png" }],
    };
    const migrated = migrateLegacyState({ ...emptyState(), cards: [card] } as unknown as AppState);
    expect("stickers" in migrated.cards[0]).toBe(false);
    expect(migrated.cards[0].name).toBe("Note");
    expect(mediaReferences(migrated).fileIds).toEqual([]);
  });

  it("migrates archived items arriving from a device or backup on an earlier version", () => {
    const { state } = mergeStates(emptyState(), archivedState());
    expect(state.cards.find((item) => item.id === "gone")?.deletedAt).toBeTruthy();
    expect(state.lists.find((item) => item.id === "old")?.deletedAt).toBeTruthy();
  });
});
