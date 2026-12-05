export type EntityKind = "workspace" | "board" | "list" | "card" | "label";

export interface Trashable {
  deletedAt?: string;
  deletedBatch?: string;
}

export interface Workspace extends Trashable {
  id: string;
  name: string;
  /** The tile's color, gradient or image, as on a board; the default green gradient when unset. */
  background?: string;
  backgroundGradient?: string;
  backgroundImageId?: string;
  sourceTrelloId?: string;
}

export interface AutomationRule {
  id: string;
  listId: string;
  /** "approved" and "declined" run when every approver approves the card, or one declines it. */
  trigger?: "move" | "button" | "due" | "approved" | "declined";
  name?: string;
  createdAt?: string;
  leadMinutes?: number;
  action: "trash" | "add-label" | "move-to-list";
  labelId?: string;
  /** The list a "move-to-list" rule moves the card to. */
  targetListId?: string;
}

export interface Board extends Trashable {
  id: string;
  workspaceId: string;
  name: string;
  description: string;
  /** A #rrggbb color, also under a gradient or an image. */
  background: string;
  /** A key of `fillGradients`. */
  backgroundGradient?: string;
  backgroundImageId?: string;
  sourceTrelloId?: string;
  members?: Member[];
  automationRules?: AutomationRule[];
  /** Groups of adjacent lists, e.g. "Development" = Todo + In progress + Testing. */
  zones?: Zone[];
  /** Project document twin of the board (Markdown); links `/c/<id>` point at cards. */
  doc?: string;
  /** Cards that have not changed for a week or more fade; off when unset. "pirate", a look older versions offered, fades too. */
  cardAging?: "regular" | "pirate";
  /** What every card on the board must have; see model/requiredFields. */
  requiredFields?: RequiredFields;
  /** What finishing a card does on this board; see model/cardDone. */
  cardDone?: CardDoneSettings;
  /** A temporary board moves to the trash at this time; see model/boardExpiry. */
  expiresAt?: string;
  starred: boolean;
}

/** What happens to a card of the board when it is finished with its Done button. */
export interface CardDoneSettings {
  /** The list a finished card goes to, on this board or another; it stays in its list when unset. */
  listId?: string;
  /** To the top of that list rather than the bottom. */
  top?: boolean;
  /** A card moved into that list by hand is finished too, and one moved out of it is no longer. */
  markInList?: boolean;
  checkItems?: boolean;
  clearDue?: boolean;
  clearLabels?: boolean;
  clearMembers?: boolean;
  /** Moves the finished card to the trash instead. */
  trash?: boolean;
  /** No celebration when a card is finished. */
  quiet?: boolean;
}

/** Fields every card on a board must have, checked on the card and, with `blockMoves`, before it leaves its list. */
export interface RequiredFields {
  description?: boolean;
  members?: boolean;
  startDate?: boolean;
  dueDate?: boolean;
  labels?: boolean;
  checklists?: boolean;
  /** Every item of every checklist is checked. */
  checklistsDone?: boolean;
  /** Members and labels every card must have. */
  memberIds?: string[];
  labelIds?: string[];
  /** Compared without case and surrounding spaces. */
  descriptionRule?: { op: "contains" | "equals" | "starts-with"; text: string };
  /** A checklist of this name, without case. */
  checklistName?: string;
  /** A card that lacks a field stays in its list. */
  blockMoves?: boolean;
}

export interface Zone {
  id: string;
  name: string;
  /** A #rrggbb color, also under a gradient: the frame's border. */
  color: string;
  /** A key of `fillGradients` for the zone's header. */
  gradient?: string;
}

export interface Member {
  id: string;
  name: string;
}

export interface BoardList extends Trashable {
  id: string;
  boardId: string;
  name: string;
  position: number;
  /** A list belongs to at most one zone of its board. */
  zoneId?: string;
  /** A Trello color name from `listColors`, shown as its light shade, or a #rrggbb color. */
  color?: string;
  /** A key of `fillGradients`; it takes the place of the color. */
  gradient?: string;
  /** The most cards the list should hold; above it the list turns red. */
  cardLimit?: number;
}

export interface Label {
  id: string;
  boardId: string;
  name: string;
  color: string;
  deleted?: boolean;
  /** Labels with the same `linkId` are one label shared between boards: a change to one goes to all of them. */
  linkId?: string;
}

export interface ChecklistItem {
  id: string;
  name: string;
  checked: boolean;
  linkedCardId?: string;
}

export interface Checklist {
  id: string;
  name: string;
  items: ChecklistItem[];
}

/** `relates`: the cards are related, both ways; `duplicates`: this card repeats the work of `cardId`. */
export interface CardLink {
  id: string;
  kind: "relates" | "duplicates";
  cardId: string;
}

export interface Comment {
  id: string;
  text: string;
  author: string;
  authorDeviceId?: string;
  createdAt: string;
  /** The comment this one replies to; see model/comments. */
  parentId?: string;
  /** A deleted comment kept, without its text, for the replies under it. */
  deleted?: true;
}

export function canEditComment(comment: Comment, deviceId: string): boolean {
  return !comment.authorDeviceId || comment.authorDeviceId === deviceId;
}

export interface Attachment {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  sourceUrl?: string;
  status: "local" | "missing" | "link";
  linkedCardId?: string;
  /** When it was attached (ISO); absent on attachments saved before it was recorded. */
  addedAt?: string;
}

export interface Card extends Trashable {
  id: string;
  boardId: string;
  listId: string;
  name: string;
  description: string;
  position: number;
  createdAt?: string;
  labelIds: string[];
  memberIds?: string[];
  startAt?: string;
  dueAt?: string;
  dueReminderMinutes?: number;
  automationRunKeys?: string[];
  checklists: Checklist[];
  comments: Comment[];
  attachments: Attachment[];
  /** Always shown at the normal size; "full" survives only in data saved before that size was dropped. */
  /** Fills the whole tile: a color, a gradient (a key of `fillGradients`) or an image attachment. */
  cover?: { attachmentId?: string; color?: string; gradient?: string };
  sourceTrelloId?: string;
  sourceTrelloShortLink?: string;
  isTemplate?: boolean;
  /** Parent card for sub-cards. */
  parentCardId?: string;
  /** An epic: a card that gathers other work as its sub-cards; see model/connections. */
  isEpic?: boolean;
  /** Links to other cards without hierarchy or dependency; see model/connections. */
  links?: CardLink[];
  /** Cards with the same `mirrorId` mirror each other; see model/mirrors. */
  mirrorId?: string;
  /** How urgent the card is; none when unset. See model/priority. */
  priority?: Priority;
  /** When the card was finished (ISO); see model/cardDone. */
  doneAt?: string;
  /** The board members asked to approve the card, with their decisions; see model/approvals. */
  approvals?: Approval[];
}

export type ApprovalDecision = "approved" | "declined";

/** Where a card's approval stands: declined by anyone, approved by all, or waiting on someone. */
export type ApprovalStatus = "pending" | ApprovalDecision;

/** A board member asked to approve a card, and their decision once made. */
export interface Approval {
  memberId: string;
  decision?: ApprovalDecision;
  /** When the decision was made (ISO). */
  decidedAt?: string;
  /** Why the card was declined, if the approver said. */
  comment?: string;
}

export type Priority = "critical" | "high" | "medium" | "low";

export interface Revision {
  id: string;
  parentId?: string;
  parentIds?: string[];
  entityKind: EntityKind;
  entityId: string;
  createdAt: string;
  deviceId: string;
  snapshot: Workspace | Board | BoardList | Card | Label;
}

export interface ActivityEvent {
  id: string;
  entityKind: EntityKind;
  entityId: string;
  boardId?: string;
  previousBoardId?: string;
  createdAt: string;
  deviceId: string;
  summary: string;
  category: "change" | "comment";
}

/**
 * How often one device viewed a board or a card on one local day. Only that device changes its counter, so syncing
 * devices keep the larger count. `id` is `kind:entityId:deviceId:day`.
 */
export interface ViewCount {
  id: string;
  kind: "board" | "card";
  entityId: string;
  boardId: string;
  deviceId: string;
  /** The device's author name when it last counted a view; views count per person by this name. */
  author: string;
  day: string;
  count: number;
  lastAt: string;
}

export interface AppState {
  workspaces: Workspace[];
  boards: Board[];
  lists: BoardList[];
  cards: Card[];
  labels: Label[];
  revisions: Revision[];
  activity?: ActivityEvent[];
  heads: Record<string, string>;
  ancestry: Record<string, string[]>;
  /** Permanently deleted entities ("kind:id" -> ISO time); synced so purges propagate. */
  tombstones?: Record<string, string>;
  /** Board visits and card views, kept outside the history. */
  views?: ViewCount[];
}

export interface BoardFilter {
  keyword: string;
  labelId: string;
  memberId?: string;
  due: "any" | "overdue" | "next-week" | "none";
  /** A priority, "none" for cards without one, or empty for any. */
  priority?: Priority | "none" | "";
  /** An approval status, "none" for cards without approvers, or empty for any. */
  approval?: ApprovalStatus | "none" | "";
}

export const emptyBoardFilter = (): BoardFilter => ({
  keyword: "",
  labelId: "",
  memberId: "",
  priority: "",
  due: "any",
});

export const emptyState = (): AppState => ({
  workspaces: [],
  boards: [],
  lists: [],
  cards: [],
  labels: [],
  revisions: [],
  activity: [],
  heads: {},
  ancestry: {},
});
