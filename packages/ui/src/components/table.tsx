import {
  Children,
  createContext,
  isValidElement,
  type ComponentProps,
  type ReactNode,
  useContext,
} from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { cn } from "../lib/utils";

type ViewProps = ComponentProps<typeof View>;

const TableRowNoBottomBorderContext = createContext(false);

function renderTextChildren(className: string, children: ReactNode) {
  return Children.map(children, (child, index) => {
    if (typeof child === "string" || typeof child === "number") {
      return (
        <Text key={index} className={className}>
          {child}
        </Text>
      );
    }
    return child;
  });
}

function Table({ className, children, ...props }: ViewProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator
      className="w-full"
      contentContainerClassName="w-full"
    >
      <View
        data-slot="table"
        className={cn("w-full flex-col text-sm", className)}
        {...props}
      >
        {children}
      </View>
    </ScrollView>
  );
}

function TableHeader({ className, ...props }: ViewProps) {
  return (
    <View
      data-slot="table-header"
      className={cn("flex-col", className)}
      {...props}
    />
  );
}

type TableBodyProps = ViewProps;

function TableBody({ className, children, ...props }: TableBodyProps) {
  const rows = Children.toArray(children);
  const lastIndex = rows.length - 1;

  return (
    <View
      data-slot="table-body"
      className={cn("flex-col", className)}
      {...props}
    >
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) {
          return child;
        }
        return (
          <TableRowNoBottomBorderContext.Provider
            key={child.key ?? `table-body-row-${index}`}
            value={index === lastIndex}
          >
            {child}
          </TableRowNoBottomBorderContext.Provider>
        );
      })}
    </View>
  );
}

function TableFooter({ className, children, ...props }: ViewProps) {
  const rows = Children.toArray(children);
  const lastIndex = rows.length - 1;

  return (
    <View
      data-slot="table-footer"
      className={cn("border-t border-border bg-muted/50", className)}
      {...props}
    >
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) {
          return child;
        }
        return (
          <TableRowNoBottomBorderContext.Provider
            key={child.key ?? `table-footer-row-${index}`}
            value={index === lastIndex}
          >
            {child}
          </TableRowNoBottomBorderContext.Provider>
        );
      })}
    </View>
  );
}

type TableRowProps = ViewProps & {
  selected?: boolean;
  onPress?: ComponentProps<typeof Pressable>["onPress"];
  noBottomBorder?: boolean;
};

function TableRow({
  className,
  selected,
  onPress,
  noBottomBorder,
  children,
  ...props
}: TableRowProps) {
  const omitBorderFromContext = useContext(TableRowNoBottomBorderContext);
  const omitBottomBorder = noBottomBorder ?? omitBorderFromContext;

  const rowClassName = cn(
    "flex-row",
    omitBottomBorder ? "border-0" : "border-b border-border",
    selected && "bg-muted",
    className,
  );

  if (onPress) {
    return (
      <Pressable
        data-slot="table-row"
        accessibilityRole="button"
        onPress={onPress}
        className={cn(rowClassName, "active:bg-muted/50")}
        {...(props as ComponentProps<typeof Pressable>)}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View data-slot="table-row" className={rowClassName} {...props}>
      {children}
    </View>
  );
}

type TableHeadProps = ComponentProps<typeof Text> & {
  className?: string;
  children?: ReactNode;
};

function TableHead({ className, children, ...props }: TableHeadProps) {
  const layoutClassName = cn(
    "h-10 min-w-[80px] flex-1 justify-center bg-card px-4",
    className,
  );
  const textClassName =
    "text-left font-mono text-[11px] font-normal tracking-[0.7px] text-text-soft uppercase";

  if (typeof children === "string" || typeof children === "number") {
    return (
      <Text
        data-slot="table-head"
        accessibilityRole="header"
        className={cn(layoutClassName, textClassName)}
        {...props}
      >
        {children}
      </Text>
    );
  }

  return (
    <View
      data-slot="table-head"
      className={cn(layoutClassName, "flex-row items-center")}
      accessibilityRole="header"
    >
      {renderTextChildren(textClassName, children)}
    </View>
  );
}

type TableCellProps = ViewProps & {
  children?: ReactNode;
};

function TableCell({ className, children, ...props }: TableCellProps) {
  const cellClassName = cn(
    "min-w-[80px] flex-1 justify-center px-4 py-3",
    className,
  );
  const textClassName = "text-sm text-foreground";

  return (
    <View
      data-slot="table-cell"
      className={cn(cellClassName, "flex-row items-center")}
      {...props}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <Text className={textClassName}>{children}</Text>
      ) : (
        renderTextChildren(textClassName, children)
      )}
    </View>
  );
}

type TableCaptionProps = ComponentProps<typeof Text>;

function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <Text
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
};