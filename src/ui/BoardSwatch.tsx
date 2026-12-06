import { backdropFill, type Board } from "../model";
import { useFillStyle } from "./useFileUrl";

/** The small square of a board's background, next to the board's name. */
export function BoardSwatch({ board }: { board: Board }) {
  return (
    <span
      className="h-5 w-6 flex-none rounded-[3px]"
      style={{ background: useFillStyle(backdropFill(board)).background }}
    />
  );
}
