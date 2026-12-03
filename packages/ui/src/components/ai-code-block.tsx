import * as Clipboard from "expo-clipboard";
import { Check, Copy } from "lucide-react-native";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { cn } from "../lib/utils";
import { hitSlopToMinTouch, TOUCH_TARGET } from "../lib/touch-target";

const COPY_FEEDBACK_MS = 2000;

const KEYWORDS = new Set(
  "import from export default const let var function return if else for while new class extends await async try catch def print in True False None null true false undefined type interface".split(
    " ",
  ),
);

const TOKEN =
  /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/g;

function highlightLine(line: string, lang: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of line.matchAll(TOKEN)) {
    const index = m.index ?? 0;
    if (index > last) {
      out.push(line.slice(last, index));
    }
    const end = index + m[0].length;
    if (m[1]) {
      out.push(
        <Text key={k++} className="text-[#767866]">
          {m[1]}
        </Text>,
      );
    } else if (m[2]) {
      const isKey = lang === "json" && /^\s*:/.test(line.slice(end));
      out.push(
        <Text
          key={k++}
          className={isKey ? "text-[#b7c8e6]" : "text-[#9fc2a5]"}
        >
          {m[2]}
        </Text>,
      );
    } else if (m[3]) {
      out.push(
        <Text key={k++} className="text-[#d9a0ff]">
          {m[3]}
        </Text>,
      );
    } else if (m[4]) {
      out.push(
        <Text
          key={k++}
          className={
            KEYWORDS.has(m[4]) ? "text-[#cba879]" : "text-[#e8b77a]"
          }
        >
          {m[4]}
        </Text>,
      );
    } else if (m[5]) {
      out.push(
        KEYWORDS.has(m[5]) ? (
          <Text key={k++} className="text-[#cba879]">
            {m[5]}
          </Text>
        ) : (
          m[5]
        ),
      );
    }
    last = end;
  }
  if (last < line.length) {
    out.push(line.slice(last));
  }
  return out;
}

function highlightBashLine(line: string): ReactNode[] {
  if (/^\s*#/.test(line)) {
    return [
      <Text key="comment" className="text-[#767866]">
        {line}
      </Text>,
    ];
  }
  return [
    <Text key="prompt" className="text-[#767866]">
      ${" "}
    </Text>,
    line,
  ];
}

type AiCodeBlockProps = ComponentProps<typeof View> & {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
};

function AiCodeBlock({
  code,
  language = "ts",
  filename,
  showLineNumbers = false,
  className,
  ...props
}: AiCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const lines = code.split("\n");
  const isBash = language === "bash" || language === "sh";

  const handleCopy = useCallback(() => {
    void Clipboard.setStringAsync(code).catch(() => {});
    setCopied(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
  }, [code]);

  return (
    <View
      data-slot="ai-code-block"
      className={cn(
        "overflow-hidden rounded-[10px] border border-border-card bg-card",
        className,
      )}
      {...props}
    >
      <View className="flex-row items-center justify-between border-b border-border py-1.5 pl-3.5 pr-2">
        <Text className="font-mono text-xs text-text-dim" numberOfLines={1}>
          {filename ?? language}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Copiar código"
          onPress={handleCopy}
          hitSlop={hitSlopToMinTouch(72, 28)}
          className="min-h-11 flex-row items-center gap-1.5 rounded-md px-2 active:bg-accent"
          style={{ minHeight: TOUCH_TARGET }}
        >
          {copied ? (
            <Check size={13} className="text-foreground" />
          ) : (
            <Copy size={13} className="text-text-soft" />
          )}
          <Text className="font-sans text-xs font-medium text-text-soft">
            {copied ? "Copiado" : "Copiar"}
          </Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator>
        <View className="flex-row gap-4 px-4 py-3.5">
          {showLineNumbers ? (
            <View
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
            >
              {lines.map((_, i) => (
                <Text
                  key={i}
                  className="font-mono text-[13px] leading-[22px] text-text-dim"
                >
                  {i + 1}
                </Text>
              ))}
            </View>
          ) : null}
          <View>
            {lines.map((line, i) => (
              <Text
                key={i}
                className="font-mono text-[13px] leading-[22px] text-secondary-foreground"
              >
                {isBash ? highlightBashLine(line) : highlightLine(line, language)}
              </Text>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export { AiCodeBlock };
export type { AiCodeBlockProps };