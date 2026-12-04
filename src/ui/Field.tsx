import {
  type InputHTMLAttributes,
  type Ref,
  type RefObject,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";

export type FieldSize = "sm" | "md";

// 16px text on phones keeps iOS from zooming into a focused field.
const looks = {
  light:
    "rounded-sm border border-ink-faint bg-white font-normal text-ink placeholder:text-ink-muted disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:text-ink-muted max-phone:text-[16px]",
  dark: "rounded-sm border border-[#6b778c] bg-[#22272b] font-normal text-white placeholder:text-[#c7d1db] disabled:cursor-not-allowed disabled:opacity-50 max-phone:text-[16px]",
  toolbar:
    "rounded-md border border-[#ffffff55] bg-[#ffffff33] text-inherit placeholder:text-inherit placeholder:opacity-80 focus:bg-white focus:text-ink focus:outline-2 focus:outline-brand max-phone:text-[16px]",
};
export type FieldTone = keyof typeof looks;
const sizes: Record<FieldSize, string> = {
  sm: "px-2 py-1.5 text-[14px]",
  md: "p-2.5 text-[14px]",
};

function fieldClass(size: FieldSize, className?: string, tone: FieldTone = "light") {
  const look = `${looks[tone]} ${sizes[size]}`;
  return className ? `${look} ${className}` : look;
}

/**
 * The app's form fields. `size="md"` (default) is the field of a dialog, composer or form; `sm` a compact field in a
 * dense row (filters, card dates, the boxes under the card's actions). `className` may only add layout (width,
 * height, margins, flex, resize). `tone` is `dark` on the dark top bar, `toolbar` on a board's colored toolbar.
 */
export function Input({
  size = "md",
  tone,
  className,
  ref,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  size?: FieldSize;
  tone?: FieldTone;
  ref?: Ref<HTMLInputElement>;
}) {
  return <input ref={ref} className={fieldClass(size, className, tone)} {...props} />;
}

/** A dropdown with the look of `Input`; `tone="dark"` is one on the dark top bar. */
export function Select({
  size = "md",
  tone,
  className,
  ref,
  ...props
}: Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> & {
  size?: FieldSize;
  tone?: FieldTone;
  ref?: Ref<HTMLSelectElement>;
}) {
  return <select ref={ref} className={fieldClass(size, className, tone)} {...props} />;
}

/**
 * Keeps a textarea as high as its text: one line when empty, one more line each time the text wraps. Native
 * `field-sizing: content` would do it, but Firefox and Safari lack it.
 */
export function useAutoHeight(ref: RefObject<HTMLTextAreaElement | null>, enabled = true) {
  // After every render, since the text may have changed; it is cheap next to the render itself.
  useLayoutEffect(() => {
    if (enabled && ref.current) fitHeight(ref.current);
  });
  // A narrower field wraps the text onto more lines.
  useLayoutEffect(() => {
    const field = ref.current;
    if (!enabled || !field) return;
    const observer = new ResizeObserver(() => fitHeight(field));
    observer.observe(field);
    return () => observer.disconnect();
  }, [ref, enabled]);
}

function fitHeight(field: HTMLTextAreaElement) {
  field.style.height = "auto";
  field.style.height = `${field.scrollHeight + field.offsetHeight - field.clientHeight}px`;
}

/**
 * A multi-line field with the look of `Input`; it resizes vertically. With `autoSize` it starts one line high, as high
 * as an `Input`, and grows with its text instead.
 */
export function Textarea({
  size = "md",
  className,
  ref,
  autoSize = false,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  size?: FieldSize;
  ref?: Ref<HTMLTextAreaElement>;
  autoSize?: boolean;
}) {
  const field = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => field.current as HTMLTextAreaElement);
  useAutoHeight(field, autoSize);
  const resize = autoSize ? "resize-none overflow-hidden" : "resize-y";
  return (
    <textarea
      ref={field}
      rows={autoSize ? 1 : undefined}
      className={fieldClass(size, className ? `${resize} ${className}` : resize)}
      {...props}
    />
  );
}

/**
 * A native checkbox (or, with `type="radio"`, radio button) in the brand color, without the margins the browser
 * gives it; put it in a `flex items-center` label.
 */
export function Checkbox({
  className,
  type = "checkbox",
  ref,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  type?: "checkbox" | "radio";
  ref?: Ref<HTMLInputElement>;
}) {
  const check = "m-0 size-4 flex-none cursor-pointer accent-brand disabled:cursor-not-allowed";
  return <input ref={ref} type={type} className={className ? `${check} ${className}` : check} {...props} />;
}

/** A native slider in the brand color; `className` may only add layout. */
export function Range({ className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const look = "cursor-pointer accent-brand";
  return <input type="range" className={className ? `${look} ${className}` : look} {...props} />;
}
