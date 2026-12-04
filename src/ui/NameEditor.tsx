import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { useAutoHeight } from "./Field";

export function NameEditor({
  value,
  label,
  className,
  size,
  multiline = false,
  onCommit,
}: {
  value: string;
  label: string;
  className?: string;
  /** The field's width in characters. */
  size?: number;
  /** A textarea as high as the name, which wraps instead of scrolling sideways; Enter still saves. */
  multiline?: boolean;
  onCommit: (name: string) => void;
}) {
  const [draft, setDraft] = useState(value);
  const editing = useRef(false);
  const cancelled = useRef(false);
  const area = useRef<HTMLTextAreaElement>(null);
  useAutoHeight(area, multiline);
  useEffect(() => {
    if (!editing.current) setDraft(value);
  }, [value]);
  function save() {
    editing.current = false;
    if (cancelled.current) {
      cancelled.current = false;
      setDraft(value);
      return;
    }
    const name = draft.trim();
    if (name && name !== value) onCommit(name);
    else setDraft(value);
  }
  function keyDown(event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.blur();
    }
    if (event.key === "Escape") {
      event.stopPropagation();
      cancelled.current = true;
      event.currentTarget.blur();
    }
  }
  const common = {
    className,
    "aria-label": label,
    value: draft,
    onFocus: () => {
      editing.current = true;
    },
    onBlur: save,
    onKeyDown: keyDown,
  };
  return multiline ? (
    <textarea
      ref={area}
      rows={1}
      {...common}
      className={`resize-none overflow-hidden ${className ?? ""}`}
      onChange={(event) => setDraft(event.target.value.replace(/\n/g, " "))}
    />
  ) : (
    <input size={size} {...common} onChange={(event) => setDraft(event.target.value)} />
  );
}
