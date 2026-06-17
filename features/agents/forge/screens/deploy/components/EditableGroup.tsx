import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface EditableGroupProps {
  label: string;
  route: string;
  children: React.ReactNode;
}

export function EditableGroup({ label, route, children }: EditableGroupProps) {
  const theme = Colors[useColorScheme()];
  const router = useRouter();

  function handleEdit() {
    router.push({ pathname: route, params: { fromReview: "1" } });
  }

  return (
    <View style={styles.group}>
      <View style={styles.header}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {label}
        </Text>
      </View>
      <View style={styles.rows}>{children}</View>
      <Pressable
        onPress={handleEdit}
        hitSlop={8}
        style={[
          styles.editButton,
          {
            backgroundColor: "rgba(44,107,237,0.1)",
            borderColor: theme.electricBlue,
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Edit ${label}`}
      >
        <Text style={[styles.editText, { color: theme.electricBlue }]}>
          Edit
        </Text>
        <Ionicons name="chevron-forward" size={14} color={theme.electricBlue} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 44,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    minHeight: 40,
    minWidth: 44,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 15,
  },
  editText: {
    fontSize: 13,
    fontWeight: "600",
  },
  rows: {
    gap: 14,
  },
});
