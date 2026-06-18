import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface TickerTagInputProps {
  value: string[];
  onChange: (tickers: string[]) => void;
  label: string;
  overlappingTickers: string[];
  maxTickers?: number;
}

const TICKER_REGEX = /^[A-Z]{1,5}$/;
const FORMAT_HINT =
  "We'll confirm each symbol's availability when your agent scans.";

export function TickerTagInput({
  value,
  onChange,
  label,
  overlappingTickers,
  maxTickers = 10,
}: TickerTagInputProps) {
  const theme = Colors[useColorScheme()];
  const inputRef = useRef<TextInput>(null);
  const [inputText, setInputText] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);

  const atMax = value.length >= maxTickers;

  const handleSubmit = () => {
    const normalized = inputText.trim().toUpperCase();
    if (!normalized) return;

    if (!TICKER_REGEX.test(normalized)) {
      setInputError("Ticker must be 1–5 uppercase letters");
      return;
    }

    if (value.includes(normalized)) {
      setInputError(`${normalized} is already in this list`);
      return;
    }

    if (process.env.EXPO_OS === "ios") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    onChange([...value, normalized]);
    setInputText("");
    setInputError(null);
  };

  const handleRemove = (ticker: string) => {
    onChange(value.filter((t) => t !== ticker));
  };

  const isOverlapping = (ticker: string) => overlappingTickers.includes(ticker);

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.textPrimary }]}>{label}</Text>

      {/* Chip + input flow */}
      <View
        style={[
          styles.inputArea,
          {
            backgroundColor: theme.inputBackground,
            borderColor: theme.inputBorder,
          },
        ]}
      >
        <View style={styles.chipWrap}>
          {value.map((ticker) => {
            const overlapping = isOverlapping(ticker);
            return (
              <View
                key={ticker}
                style={[
                  styles.chip,
                  { backgroundColor: theme.surface },
                  overlapping && styles.chipOverlapping,
                ]}
              >
                <Text style={[styles.chipText, { color: theme.electricBlue }]}>
                  {ticker}
                </Text>

                {/* Remove button — 44×44pt touch target via hitSlop */}
                <TouchableOpacity
                  onPress={() => handleRemove(ticker)}
                  hitSlop={{ top: 10, bottom: 10, left: 8, right: 10 }}
                  style={styles.removeButton}
                >
                  <Text style={[styles.removeText, { color: theme.textSecondary }]}>
                    ×
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        {/* Entry row — text input + explicit Add button (don't rely on the keyboard's return key alone) */}
        {!atMax && (
          <View style={styles.entryRow}>
            <TextInput
              ref={inputRef}
              style={[styles.textInput, styles.entryInput, { color: theme.textPrimary }]}
              value={inputText}
              onChangeText={(t) => {
                setInputText(t.toUpperCase());
                if (inputError) setInputError(null);
              }}
              onSubmitEditing={handleSubmit}
              placeholder="AAPL"
              placeholderTextColor={theme.textDisabled}
              autoCapitalize="characters"
              autoCorrect={false}
              returnKeyType="done"
              maxLength={5}
              blurOnSubmit={false}
            />
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={!inputText.trim()}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityRole="button"
              accessibilityLabel={`Add ${label} ticker`}
              style={[
                styles.addButton,
                {
                  backgroundColor: inputText.trim()
                    ? theme.electricBlue
                    : theme.surface,
                  borderColor: theme.inputBorder,
                },
              ]}
            >
              <Text
                style={[
                  styles.addButtonText,
                  { color: inputText.trim() ? "#FFFFFF" : theme.textDisabled },
                ]}
              >
                Add
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Format validation error — kept inside the bordered box, directly under the active field */}
        {inputError && (
          <Text style={[styles.errorText, { color: theme.danger }]}>
            {inputError}
          </Text>
        )}
      </View>

      {/* One-time format hint — informational, not a per-ticker warning */}
      {!atMax && (
        <Text style={[styles.hint, { color: theme.textSecondary }]}>
          {FORMAT_HINT}
        </Text>
      )}

      {/* Cap reached message */}
      {atMax && (
        <Text style={[styles.hint, { color: theme.textSecondary }]}>
          Maximum {maxTickers} tickers reached
        </Text>
      )}

      {/* Overlap error */}
      {value.some(isOverlapping) && (
        <Text style={[styles.errorText, { color: theme.danger }]}>
          This ticker is also in your opposing list — remove it from one to
          continue
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  inputArea: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    minHeight: 48,
    gap: 8,
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    alignItems: "center",
  },
  entryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  addButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 14,
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: "700",
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 6,
    paddingVertical: 5,
    paddingHorizontal: 10,
    gap: 4,
    borderWidth: 1,
    borderColor: "transparent",
  },
  chipOverlapping: {
    borderColor: "#D64545",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  removeButton: {
    paddingHorizontal: 2,
  },
  removeText: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 18,
  },
  textInput: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.5,
    height: 28,
    padding: 0,
  },
  entryInput: {
    flex: 1,
    minWidth: 0,
  },
  hint: {
    fontSize: 12,
  },
  errorText: {
    fontSize: 12,
  },
});
