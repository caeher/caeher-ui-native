import type { ComponentProps, ReactNode } from "react";
import { Pressable, Text, View, type PressableProps } from "react-native";

import { cn } from "../lib/utils";
import { Badge } from "./badge";

type ViewProps = ComponentProps<typeof View>;

type ProjectCardProps = Omit<ViewProps, "children"> & {
  title: string;
  num?: string;
  description?: string;
  tags?: string[];
  kind?: string;
  icon?: ReactNode;
  visual?: ReactNode;
  visualClassName?: string;
  cta?: string;
  onPress?: () => void;
  className?: string;
};

function ProjectCardVisual({
  kind,
  icon,
  visual,
  visualClassName,
}: Pick<
  ProjectCardProps,
  "kind" | "icon" | "visual" | "visualClassName"
>) {
  return (
    <View
      className={cn(
        "relative h-[178px] overflow-hidden bg-surface-editor",
        visualClassName,
      )}
    >
      {kind ? (
        <Text className="absolute left-4 top-3.5 font-mono text-[11px] text-[#a6a69a]">
          {kind}
        </Text>
      ) : null}
      {icon ? (
        <View className="absolute right-4 top-3 text-[#a6a69a] [&_svg]:size-4">
          {icon}
        </View>
      ) : null}
      {visual}
    </View>
  );
}

function ProjectCardBody({
  title,
  num,
  description,
  tags,
}: Pick<ProjectCardProps, "title" | "num" | "description" | "tags">) {
  return (
    <View className="flex flex-col gap-3 px-6 pt-5">
      <View className="flex-row items-baseline justify-between">
        <Text className="text-[23px] font-normal leading-[34px] tracking-[-0.6px] text-foreground">
          {title}
        </Text>
        {num ? (
          <Text className="font-mono text-[11px] text-[#767866]">{num}</Text>
        ) : null}
      </View>
      {description ? (
        <Text className="text-sm leading-[22px] text-text-soft">
          {description}
        </Text>
      ) : null}
      {tags && tags.length > 0 ? (
        <View className="flex-row flex-wrap gap-2">
          {tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function ProjectCardFooter({ cta }: { cta: string }) {
  return (
    <View className="mx-6 mt-5 flex-row justify-between border-t border-border py-4">
      <Text className="text-[13px] text-[#d7d5c7]">{cta}</Text>
      <Text
        className="text-[13px] text-[#767866]"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        +
      </Text>
    </View>
  );
}

function projectCardClassName(
  pressed: boolean,
  className?: string,
): string {
  return cn(
    "flex flex-col overflow-hidden rounded-lg border border-border-card bg-card",
    pressed && "border-[#4a4a42] bg-[#1e1e1b]",
    className,
  );
}

function ProjectCard({
  title,
  num,
  description,
  tags,
  kind,
  icon,
  visual,
  visualClassName,
  cta = "Explorar proyecto",
  onPress,
  className,
  ...props
}: ProjectCardProps) {
  const content = (
    <>
      <ProjectCardVisual
        kind={kind}
        icon={icon}
        visual={visual}
        visualClassName={visualClassName}
      />
      <ProjectCardBody
        title={title}
        num={num}
        description={description}
        tags={tags}
      />
      <ProjectCardFooter cta={cta} />
    </>
  );

  if (onPress) {
    const pressableClassName = ({ pressed }: { pressed: boolean }) =>
      projectCardClassName(pressed, className);
    const nativeClassName =
      pressableClassName as unknown as PressableProps["className"];

    return (
      <Pressable
        data-slot="project-card"
        accessibilityRole="button"
        accessibilityLabel={title}
        onPress={onPress}
        className={nativeClassName}
        {...props}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View
      data-slot="project-card"
      className={projectCardClassName(false, className)}
      {...props}
    >
      {content}
    </View>
  );
}

type PrincipleCardProps = Omit<ViewProps, "children"> & {
  title: string;
  num?: string;
  icon?: ReactNode;
  children: string;
  className?: string;
};

function PrincipleCard({
  title,
  num,
  icon,
  className,
  children,
  ...props
}: PrincipleCardProps) {
  return (
    <View
      data-slot="principle-card"
      className={cn(
        "flex flex-col gap-3.5 border-t border-[#3a3a34] pt-6",
        className,
      )}
      {...props}
    >
      <View className="flex-row justify-between">
        {icon ? (
          <View className="text-text-soft [&_svg]:size-[18px]">{icon}</View>
        ) : (
          <View />
        )}
        {num ? (
          <Text className="font-mono text-[11px] text-[#767866]">{num}</Text>
        ) : null}
      </View>
      <Text className="text-xl font-normal leading-[30px] tracking-[-0.4px] text-foreground">
        {title}
      </Text>
      <Text className="text-sm leading-[24px] text-[#a4a498]">{children}</Text>
    </View>
  );
}

type SkillGroupProps = Omit<ViewProps, "children"> & {
  label: string;
  items: string[];
  className?: string;
};

function SkillGroup({ label, items, className, ...props }: SkillGroupProps) {
  return (
    <View
      data-slot="skill-group"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    >
      <Text
        className="font-mono text-[10px] uppercase tracking-[0.7px] text-text-dim"
      >
        {label}
      </Text>
      <Text className="text-sm leading-[24px] text-[#c2c1b4]">
        {items.join(" · ")}
      </Text>
    </View>
  );
}

export { ProjectCard, PrincipleCard, SkillGroup };
export type { ProjectCardProps, PrincipleCardProps, SkillGroupProps };