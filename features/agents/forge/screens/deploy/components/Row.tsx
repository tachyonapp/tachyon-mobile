import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface RowProps {
  label: string;
  value: string;
  muted?: boolean;
}

export const Row = ({ label, value, muted }: RowProps) => {
  const theme = Colors[useColorScheme()];
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, { color: theme.textSecondary }]}>
        {label}
      </Text>
      <Text
        style={[
          styles.rowValue,
          { color: muted ? theme.textDisabled : theme.textPrimary },
          muted && styles.rowValueMuted,
        ]}
      >
        {value}
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  row: {
    gap: 2,
  },
  rowLabel: {
    fontSize: 13,
  },
  rowValue: {
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 20,
  },
  rowValueMuted: {
    fontStyle: "italic",
  },
});
