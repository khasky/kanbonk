import { useEffect, useState } from "react";
import { t } from "../i18n";
import { type Fill, fillColors, fillGradients, gradientCss, pickableGradients } from "../model/fill";
import { Button } from "./Button";
import { ColorInput } from "./ColorInput";
import { Input } from "./Field";
import { FileButton } from "./FileButton";
import { Swatch } from "./Swatch";
import { usePreviewUrl } from "./useFileUrl";

const headingClass = "m-0 text-[12px] font-semibold text-ink-subtle";
const gridClass = "grid grid-cols-6 gap-1.5";
const hex = /^#[\da-f]{6}$/i;

/** Any color: the native picker, and its hex code to type or paste; either commits once. */
function CustomColor({ value, onChange }: { value: string | undefined; onChange: (color: string) => void }) {
  const current = value && hex.test(value) ? value.toLowerCase() : "#579dff";
  const [text, setText] = useState(current);
  useEffect(() => setText(current), [current]);
  const commit = () => {
    const color = (text.startsWith("#") ? text : `#${text}`).toLowerCase();
    if (hex.test(color) && color !== value?.toLowerCase()) onChange(color);
    else setText(current);
  };
  return (
    <div className="flex items-center gap-2 text-[14px]">
      <span className="h-8 w-[50px] flex-none overflow-hidden rounded-sm bg-[conic-gradient(red,yellow,lime,cyan,blue,magenta,red)]">
        <ColorInput
          className="h-full w-full cursor-pointer border-0 p-0 opacity-85"
          value={current}
          label={t("ui.fillCustom")}
          onCommit={onChange}
        />
      </span>
      <span className="flex-1">{t("ui.fillCustom")}</span>
      <Input
        size="sm"
        className="w-[92px] flex-none font-mono"
        aria-label={`${t("ui.fillCustom")}, HEX`}
        value={text}
        maxLength={7}
        spellCheck={false}
        onChange={(event) => setText(event.target.value.trim())}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit();
        }}
      />
    </div>
  );
}

function ImageSwatch({
  id,
  name,
  pressed,
  onClick,
}: {
  id: string;
  name: string;
  pressed: boolean;
  onClick: () => void;
}) {
  const url = usePreviewUrl(id);
  return (
    <Swatch
      color={url ? `url("${url}") center / cover` : "var(--color-surface-sunken)"}
      label={name}
      pressed={pressed}
      onClick={onClick}
    />
  );
}

/**
 * Picks what fills a board, a workspace, a card, a list or a zone: a standard color, a standard gradient, any color from
 * the color picker or its hex code, or an image — one of `images` or a new one from `onUpload`, which stores it and then
 * calls `onChange`. Without `onUpload` there are no images, and with `gradients={false}` no gradients. With
 * `removeLabel` a button clears the fill.
 */
export function FillPicker({
  value,
  onChange,
  onUpload,
  images = [],
  colors = fillColors,
  colorLabel = (color) => t("ui.fillColor", { color }),
  gradients = true,
  removeLabel,
  onRemove,
}: {
  value: Fill | undefined;
  onChange: (fill: Fill) => void;
  onUpload?: (file: File) => void;
  /** The standard colors to offer, as #rrggbb. */
  colors?: string[];
  /** The name a color swatch reads out; its hex code by default. */
  colorLabel?: (color: string, index: number) => string;
  gradients?: boolean;
  /** Stored images to pick from, e.g. a card's image attachments. */
  images?: Array<{ id: string; name: string }>;
  removeLabel?: string;
  onRemove?: () => void;
}) {
  const plain = !value?.imageId && !value?.gradient;
  const shownImages =
    value?.imageId && !images.some((image) => image.id === value.imageId)
      ? [...images, { id: value.imageId, name: t("ui.fillImage") }]
      : images;
  return (
    <div className="grid gap-3">
      <h5 className={headingClass}>{t("ui.fillColors")}</h5>
      <div className={gridClass}>
        {colors.map((color, index) => (
          <Swatch
            key={color}
            color={color}
            label={colorLabel(color, index)}
            pressed={plain && value?.color?.toLowerCase() === color}
            onClick={() => onChange({ color })}
          />
        ))}
      </div>
      {gradients && <h5 className={headingClass}>{t("ui.fillGradients")}</h5>}
      {gradients && (
        <div className={gridClass}>
          {pickableGradients.map((gradient, index) => (
            <Swatch
              key={gradient}
              color={gradientCss(fillGradients[gradient])}
              label={t("ui.fillGradient", { index: index + 1 })}
              pressed={!value?.imageId && value?.gradient === gradient}
              onClick={() => onChange({ gradient })}
            />
          ))}
        </div>
      )}
      <CustomColor value={plain ? value?.color : undefined} onChange={(color) => onChange({ color })} />
      {onUpload && (
        <>
          <h5 className={headingClass}>{t("ui.fillImages")}</h5>
          {shownImages.length > 0 && (
            <div className={gridClass}>
              {shownImages.map((image) => (
                <ImageSwatch
                  key={image.id}
                  id={image.id}
                  name={image.name}
                  pressed={value?.imageId === image.id}
                  onClick={() => onChange({ imageId: image.id })}
                />
              ))}
            </div>
          )}
          <FileButton
            accept="image/*"
            className="justify-self-start"
            onFiles={(files) => {
              if (files[0]) onUpload(files[0]);
            }}
          >
            {t("ui.fillUpload")}
          </FileButton>
        </>
      )}
      {removeLabel && onRemove && (
        <Button variant="secondary" className="justify-self-start" onClick={onRemove} disabled={!value}>
          {removeLabel}
        </Button>
      )}
    </div>
  );
}
