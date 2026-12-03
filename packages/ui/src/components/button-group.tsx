/** RN: ButtonGroupSeparator usa View 1px + bg-input; sin Separator público (issue #43). */
import type { ComponentProps } from "react";
import { View } from "react-native";

import { Slot, composeAsChild } from "../lib/compose";
import { cn } from "../lib/utils";
import { cva, type VariantProps } from "../lib/variants";

const buttonGroupVariants = cva(
  "flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 [&>*]:focus-visible:relative [&>*]:focus-visible:z-10",
  {
    variants: {
      orientation: {
        horizontal:
          "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none",
        vertical:
          "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  },
);

type ViewProps = ComponentProps<typeof View>;

function ButtonGroup({
  className,
  orientation,
  ...props
}: ViewProps & VariantProps<typeof buttonGroupVariants>) {
  return (
    <View
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  );
}

function ButtonGroupText({
  className,
  asChild = false,
  ...props
}: ViewProps & {
  asChild?: boolean;
}) {
  const textProps = {
    className: cn(
      "flex items-center gap-2 rounded-md border bg-muted px-4 text-sm font-medium shadow-xs [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      className,
    ),
    ...props,
  };

  if (composeAsChild(asChild, View) === Slot) {
    return <Slot {...textProps} />;
  }

  return <View {...textProps} />;
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: ViewProps & {
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <View
      data-slot="button-group-separator"
      data-orientation={orientation}
      importantForAccessibility="no-hide-descendants"
      className={cn(
        "relative m-0 self-stretch bg-input",
        orientation === "vertical" ? "w-px" : "h-px w-full",
        className,
      )}
      {...props}
    />
  );
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
};