import type { HTMLAttributes, ReactNode } from "react";
import { classNames } from "../../helpers/classNames";

export type CardPadding = "0" | "8" | "16" | "24";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  padding?: CardPadding;
  max?: boolean;
  withBorder?: boolean;
}

const mapPaddingToClass: Record<CardPadding, string> = {
  "0": "p-0",
  "8": "p-2",
  "16": "p-4",
  "24": "p-6",
};

export default function Card({
  children,
  className,
  padding = "0",
  max,
  withBorder = true,
  ...otherProps
}: CardProps) {
  return (
    <div
      className={classNames(
        " rounded-4xl overflow-hidden backdrop-blur-md bg-pink-200/10",
        { "w-full": max, "border-white border": withBorder },
        [className, mapPaddingToClass[padding]],
      )}
      {...otherProps}
    >
      {children}
    </div>
  );
}
