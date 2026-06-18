import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface CollapsibleSectionProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export const CollapsibleSection = ({
  title,
  subtitle,
  children,
}: CollapsibleSectionProps) => {
  const theme = Colors[useColorScheme()];
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.collapsible}>
      <View style={[styles.divider, { backgroundColor: theme.inputBorder }]} />
      <Pressable
        onPress={() => setExpanded((v) => !v)}
        style={styles.collapsibleHeader}
      >
        <View style={styles.collapsibleHeaderText}>
          <Text style={[styles.collapsibleTitle, { color: theme.textPrimary }]}>
            {title}
          </Text>
          <Text
            style={[styles.collapsibleSubtitle, { color: theme.textSecondary }]}
          >
            {subtitle}
          </Text>
        </View>
        <Ionicons
          name={expanded ? "chevron-up" : "chevron-down"}
          size={18}
          color={theme.textSecondary}
        />
      </Pressable>
      {expanded && <View style={styles.section}>{children}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  collapsible: {
    paddingVertical: 15,
    gap: 14,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: -16,
  },
  collapsibleHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    minHeight: 44,
  },
  collapsibleHeaderText: {
    flex: 1,
    gap: 4,
  },
  collapsibleTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  collapsibleSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  section: {
    gap: 14,
  },
});
