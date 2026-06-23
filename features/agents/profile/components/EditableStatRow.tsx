import { type ThemeColors } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface EditableStatRowProps {
  label: string;
  value: string;
  theme: ThemeColors;
  onPress: () => void;
}

export const EditableStatRow = ({
  label,
  value,
  theme,
  onPress,
}: EditableStatRowProps) => {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.statRow}>
        <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
          {label}
        </Text>
        <Text style={[styles.statValue, { color: theme.textPrimary }]}>
          {value}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(160,167,184,0.15)",
  },
  statLabel: {
    fontSize: 13,
  },
  statValue: {
    fontSize: 13,
    fontWeight: "600",
  },
});
