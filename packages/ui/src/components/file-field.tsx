import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { File as FileIcon, X } from "lucide-react-native";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { cn } from "../lib/utils";
import { Button } from "./button";
import {
  FieldFrame,
  splitField,
  useFieldControl,
  type FieldBaseProps,
} from "./field";
import { Icon } from "./icon";

type PickedFile = {
  name: string;
  size?: number;
  uri: string;
  mimeType?: string;
};

type FileFieldProps = FieldBaseProps & {
  onFilesChange?: (files: PickedFile[]) => void;
  multiple?: boolean;
  /** Ignorado en nativo: se usa el mismo botón de picker, sin arrastrar y soltar. */
  dropzone?: boolean;
  dropzoneText?: string;
  className?: string;
};

const fileSize = (b: number | undefined) => {
  if (b === undefined) return "—";
  return b < 1024
    ? `${b} B`
    : b < 1048576
      ? `${Math.round(b / 1024)} KB`
      : `${(b / 1048576).toFixed(1)} MB`;
};

function toPicked(asset: DocumentPicker.DocumentPickerAsset): PickedFile {
  return {
    name: asset.name,
    size: asset.size,
    uri: asset.uri,
    mimeType: asset.mimeType ?? undefined,
  };
}

function FileField(props: FileFieldProps) {
  const [
    base,
    { onFilesChange, multiple, dropzone: _dropzone, className },
  ] = splitField(props);
  const f = useFieldControl(base);
  const [files, setFiles] = useState<PickedFile[]>([]);
  const [picking, setPicking] = useState(false);

  const apply = (next: PickedFile[]) => {
    setFiles(next);
    onFilesChange?.(next);
  };

  const openPicker = async () => {
    if (base.disabled || picking) return;
    setPicking(true);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        multiple: !!multiple,
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;
      const picked = result.assets.map(toPicked);
      apply(multiple ? [...files, ...picked] : picked.slice(0, 1));
    } finally {
      setPicking(false);
    }
  };

  const removeAt = (index: number) => {
    apply(files.filter((_, j) => j !== index));
  };

  return (
    <FieldFrame {...f.frame}>
      <View className={cn("gap-3", className)}>
        <Button
          variant="outline"
          disabled={base.disabled || picking}
          accessibilityLabel={multiple ? "Elegir archivos" : "Elegir archivo"}
          className="min-h-11 self-start"
          onPress={openPicker}
        >
          <Text className="text-sm font-medium text-foreground">
            {multiple ? "Elegir archivos" : "Elegir archivo"}
          </Text>
        </Button>
        {files.length > 0 && (
          <View className="gap-1.5">
            {files.map((file, i) => (
              <View
                key={`${file.uri}-${i}`}
                className="flex-row items-center gap-2 rounded-md border border-border-card bg-card px-2.5 py-1.5"
              >
                <Icon icon={FileIcon} size="sm" className="text-text-soft" />
                <Text
                  className="min-w-0 flex-1 text-sm text-foreground"
                  numberOfLines={1}
                >
                  {file.name}
                </Text>
                <Text className="font-mono text-xs text-text-dim">
                  {fileSize(file.size)}
                </Text>
                <Pressable
                  onPress={() => removeAt(i)}
                  disabled={base.disabled}
                  accessibilityRole="button"
                  accessibilityLabel={`Quitar ${file.name}`}
                  hitSlop={hitSlopToMinTouch(20, 20)}
                  className="size-5 items-center justify-center rounded-full"
                >
                  <Icon icon={X} size="xs" className="text-text-soft" />
                </Pressable>
              </View>
            ))}
          </View>
        )}
      </View>
    </FieldFrame>
  );
}

export { FileField };
export type { FileFieldProps, PickedFile };