import { IconSymbol } from "@/components/shared/icon-symbol";
import { Colors } from "@/constants/theme";
import { type BotQuery } from "@/generated/graphql";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { formatArray } from "@/utils/format-array";
import { formatPct } from "@/utils/format-pct";
import React, { memo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { EditableStatRow } from "./EditableStatRow";
import { PrimaryButton } from "./PrimaryButton";
import {
  RiskSettingsEditSheet,
  type RiskSettingsField,
} from "./RiskSettingsEditSheet";
import { Section } from "./Section";
import { StatRow } from "./StatRow";

type Agent = NonNullable<BotQuery["bot"]>;

interface AdvancedConfigSectionProps {
  agent: Agent;
  onRebuild: () => void;
}

function formatSignalWeights(sw: Agent["signalWeights"]): string {
  if (!sw) return "—";
  const t = sw.technicals ?? 0;
  const n = sw.news ?? 0;
  const f = sw.fundamentals ?? 0;
  return `Technicals ${t}% / News ${n}% / Fundamentals ${f}%`;
}

function fmt(val: string | null | undefined): string {
  return val ?? "—";
}

function isEmptyState(agent: Agent): boolean {
  const hasValue = (v: unknown) => {
    if (v == null) return false;
    if (Array.isArray(v)) return v.length > 0;
    return true;
  };
  return (
    !hasValue(agent.signalWeights) &&
    !hasValue(agent.confidenceThreshold) &&
    !hasValue(agent.bullRegimeBehavior) &&
    !hasValue(agent.bearRegimeBehavior) &&
    !hasValue(agent.earningsBehavior) &&
    !hasValue(agent.subSectors) &&
    !hasValue(agent.customWatchlist) &&
    !hasValue(agent.exclusionList) &&
    !hasValue(agent.dividendPreference) &&
    !hasValue(agent.shortInterestSignal) &&
    !hasValue(agent.positionSizingMethod) &&
    !hasValue(agent.minRrRatio) &&
    !hasValue(agent.maxDrawdownProtectionPct) &&
    !hasValue(agent.recoveryMode) &&
    !hasValue(agent.sessionPreference) &&
    !hasValue(agent.dayAvoidance) &&
    !hasValue(agent.volatilityEnvPreference)
  );
}

const AdvancedConfigSection = memo(function AdvancedConfigSection({
  agent,
  onRebuild,
}: AdvancedConfigSectionProps) {
  const theme = Colors[useColorScheme()];
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingField, setEditingField] = useState<RiskSettingsField | null>(
    null,
  );

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.surface }]}>
      {/* Collapsible header */}
      <Pressable
        style={styles.header}
        onPress={() => setIsExpanded((v) => !v)}
        hitSlop={4}
      >
        <Text style={[styles.headerTitle, { color: theme.textSecondary }]}>
          ADVANCED CONFIGURATION
        </Text>
        <IconSymbol
          name={isExpanded ? "chevron.up" : "chevron.down"}
          size={14}
          color={theme.textSecondary}
        />
      </Pressable>

      {isExpanded && (
        <View style={styles.expandedContent}>
          {isEmptyState(agent) ? (
            /* Empty state — pre-8b agent */
            <View style={styles.emptyState}>
              <View
                style={[
                  styles.emptyIllustration,
                  { backgroundColor: theme.inputBorder + "33" },
                ]}
              />
              <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>
                Upgrade to Advanced Settings via Rebuild
              </Text>
              <PrimaryButton
                label="Rebuild Agent"
                onPress={onRebuild}
                theme={theme}
              />
            </View>
          ) : (
            /* Full content — at least one Feature 8b field is set */
            <View style={styles.groups}>
              {/* Intelligence & Signals */}
              <Section title="INTELLIGENCE & SIGNALS" theme={theme}>
                <StatRow
                  label="Signal Weights"
                  value={formatSignalWeights(agent.signalWeights)}
                  theme={theme}
                />
                <StatRow
                  label="Confidence"
                  value={fmt(agent.confidenceThreshold)}
                  theme={theme}
                />
                <StatRow
                  label="Bull Regime"
                  value={fmt(agent.bullRegimeBehavior)}
                  theme={theme}
                />
                <StatRow
                  label="Bear Regime"
                  value={fmt(agent.bearRegimeBehavior)}
                  theme={theme}
                />
                <StatRow
                  label="Earnings Behavior"
                  value={fmt(agent.earningsBehavior)}
                  theme={theme}
                />
              </Section>

              {/* Universe & Sectors */}
              <Section title="UNIVERSE & SECTORS" theme={theme}>
                <StatRow
                  label="Sub-sectors"
                  value={formatArray(agent.subSectors)}
                  theme={theme}
                />
                <StatRow
                  label="Watchlist"
                  value={formatArray(agent.customWatchlist)}
                  theme={theme}
                />
                <StatRow
                  label="Exclusions"
                  value={formatArray(agent.exclusionList)}
                  theme={theme}
                />
                <StatRow
                  label="Dividend Pref"
                  value={fmt(agent.dividendPreference)}
                  theme={theme}
                />
                <StatRow
                  label="Short Interest"
                  value={fmt(agent.shortInterestSignal)}
                  theme={theme}
                />
              </Section>

              {/* Sizing & Risk */}
              <Section title="SIZING & RISK" theme={theme}>
                <EditableStatRow
                  label="Sizing Method"
                  value={fmt(agent.positionSizingMethod)}
                  theme={theme}
                  onPress={() => setEditingField("positionSizingMethod")}
                />
                <EditableStatRow
                  label="Min R/R"
                  value={
                    agent.minRrRatio != null ? String(agent.minRrRatio) : "—"
                  }
                  theme={theme}
                  onPress={() => setEditingField("minRrRatio")}
                />
                <EditableStatRow
                  label="Recovery Mode"
                  value={fmt(agent.recoveryMode)}
                  theme={theme}
                  onPress={() => setEditingField("recoveryMode")}
                />
                <StatRow
                  label="Max Drawdown"
                  value={formatPct(agent.maxDrawdownProtectionPct)}
                  theme={theme}
                />
                <Text style={[styles.editNote, { color: theme.textSecondary }]}>
                  Edit trading parameters via Rebuild
                </Text>
              </Section>

              {/* Timing & Schedule */}
              <Section title="TIMING & SCHEDULE" theme={theme}>
                <StatRow
                  label="Session"
                  value={fmt(agent.sessionPreference)}
                  theme={theme}
                />
                <StatRow
                  label="Day Avoidance"
                  value={formatArray(agent.dayAvoidance)}
                  theme={theme}
                />
                <StatRow
                  label="Volatility Pref"
                  value={fmt(agent.volatilityEnvPreference)}
                  theme={theme}
                />
              </Section>

              {/* Personality & Voice */}
              <Section title="PERSONALITY & VOICE" theme={theme}>
                <StatRow
                  label="Backstory"
                  value={fmt(agent.agentBackground)}
                  theme={theme}
                />
                <StatRow
                  label="Comm Style"
                  value={fmt(agent.proposalCommunicationStyle)}
                  theme={theme}
                />
                <StatRow
                  label="Win Reaction"
                  value={fmt(agent.winReaction)}
                  theme={theme}
                />
                <StatRow
                  label="Loss Reaction"
                  value={fmt(agent.lossReaction)}
                  theme={theme}
                />
              </Section>
            </View>
          )}
        </View>
      )}

      <RiskSettingsEditSheet
        agent={agent}
        field={editingField ?? "positionSizingMethod"}
        visible={editingField !== null}
        onDismiss={() => setEditingField(null)}
      />
    </View>
  );
});

export default AdvancedConfigSection;

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 12,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  headerTitle: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  expandedContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  editNote: {
    fontSize: 12,
    fontStyle: "italic",
    marginTop: 4,
  },
  emptyState: {
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
  },
  emptyIllustration: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  groups: {
    gap: 12,
  },
});
