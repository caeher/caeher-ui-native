import {
  AiConversation,
  AiLoader,
  AiMessage,
  AiPromptInput,
  AiSuggestions,
  Badge,
} from "@caeher/ui-native";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type DemoRole = "system" | "user" | "assistant" | "error";

type DemoMessage = {
  id: string;
  role: DemoRole;
  content: string;
  name?: string;
};

const SEED: DemoMessage[] = [
  {
    id: "sys-1",
    role: "system",
    content: "Sesión de ejemplo — sin conexión a ningún modelo.",
  },
  {
    id: "user-1",
    role: "user",
    content: "¿Cómo funciona el scroll automático en esta conversación?",
  },
  {
    id: "asst-1",
    role: "assistant",
    content:
      "Al enviar mensajes, la lista sigue el final si ya estabas cerca. Si te alejas, aparece «Ir al final».",
    name: "Asistente",
  },
  {
    id: "err-1",
    role: "error",
    content: "No se pudo completar la última solicitud (demo).",
    name: "Asistente",
  },
];

let nextId = 0;
function createId(prefix: string) {
  nextId += 1;
  return `${prefix}-${nextId}`;
}

export function AiConversationScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [messages, setMessages] = useState<DemoMessage[]>(SEED);
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitted" | "streaming" | "disabled"
  >("idle");
  const [pendingReply, setPendingReply] = useState<string | null>(null);
  const [showAttach, setShowAttach] = useState(false);

  const clearTimer = useCallback(() => {
    if (replyTimer.current) {
      clearTimeout(replyTimer.current);
      replyTimer.current = null;
    }
  }, []);

  useEffect(() => () => clearTimer(), [clearTimer]);

  const handleSubmit = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }
    setMessages((prev) => [
      ...prev,
      { id: createId("user"), role: "user", content: trimmed },
    ]);
    setPendingReply(trimmed);
    setStatus("streaming");
    clearTimer();
    replyTimer.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: createId("asst"),
          role: "assistant",
          content: `Eco: ${trimmed}`,
        },
      ]);
      setPendingReply(null);
      setStatus("idle");
      replyTimer.current = null;
    }, 900);
  };

  const handleStop = () => {
    clearTimer();
    setPendingReply(null);
    setStatus("idle");
  };

  const handleRetry = () => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === "err-1"
          ? {
              ...m,
              role: "assistant",
              content: "Reintento correcto. La conversación continúa.",
            }
          : m,
      ),
    );
  };

  const handleAttach = () => {
    setShowAttach(true);
  };

  return (
    <View className="flex-1 bg-background">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        <AiConversation
          input={
            <View className="gap-3 px-5" style={{ paddingBottom: bottomPadding }}>
              <AiSuggestions
                scroll
                items={[
                  "Resume el tema en una frase",
                  {
                    label: "Ejemplo práctico",
                    prompt: "Dame un ejemplo práctico en tres pasos",
                  },
                  {
                    label: "Comparar opciones",
                    prompt: "Compara las dos opciones en una tabla breve",
                  },
                ]}
                onSelect={(text) => setPrompt(text)}
              />
              <AiPromptInput
                value={prompt}
                onChange={setPrompt}
                onSubmit={handleSubmit}
                status={status}
                onStop={handleStop}
                onAttach={handleAttach}
                attachments={
                  showAttach ? (
                    <Badge variant="outline">
                      <Text className="text-xs text-muted-foreground">
                        notas.txt
                      </Text>
                    </Badge>
                  ) : undefined
                }
              />
            </View>
          }
        >
          {messages.map((message) => {
            if (message.role === "system") {
              return (
                <AiMessage key={message.id} role="system">
                  {message.content}
                </AiMessage>
              );
            }
            if (message.role === "user") {
              return (
                <AiMessage key={message.id} role="user">
                  {message.content}
                </AiMessage>
              );
            }
            if (message.role === "error") {
              return (
                <AiMessage
                  key={message.id}
                  role="error"
                  name={message.name}
                  onRetry={handleRetry}
                >
                  {message.content}
                </AiMessage>
              );
            }
            return (
              <AiMessage
                key={message.id}
                role="assistant"
                name={message.name}
              >
                {message.content}
              </AiMessage>
            );
          })}
          {status === "streaming" && pendingReply ? (
            <>
              <AiLoader variant="dots" label="Generando respuesta…" />
              <AiMessage role="assistant" thinking />
            </>
          ) : null}
        </AiConversation>
      </KeyboardAvoidingView>
    </View>
  );
}