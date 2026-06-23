import { Colors } from "@/constants/theme";
import type { WizardState } from "@/context/WizardContext";
import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { FrameAdvisoryBanner } from "@/features/agents/forge/components/FrameAdvisoryBanner";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  PositionSizingMethod,
  RecoveryMode,
  type FrameAdvisory,
  type FrameConfig,
} from "@tachyonapp/tachyon-queue-types/config";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface SizingRiskProps {
  positionSizingMethod: PositionSizingMethod | null;
  minRrRatio: number | null;
  maxDrawdownProtectionPct: number | null;
  recoveryMode: RecoveryMode | null;
  frameConfig: FrameConfig | null;
  updateField: <K extends keyof WizardState>(
    field: K,
    value: WizardState[K],
  ) => void;
  visibleAdvisories: FrameAdvisory[];
  handleDismiss: (code: string) => void;
}

const POSITION_SIZING_OPTIONS: {
  value: PositionSizingMethod;
  label: string;
}[] = [
  { value: PositionSizingMethod.FIXED_PCT, label: "Fixed %" },
  {
    value: PositionSizingMethod.VOLATILITY_ADJUSTED,
    label: "Volatility-Adjusted",
  },
  {
    value: PositionSizingMethod.CONVICTION_SCALED,
    label: "Conviction-Scaled",
  },
];

// TODO: 1.5/2.0/2.5/3.0 is duplicated across this file, RiskSettingsEditSheet.tsx,
// tachyon-api's bot.mutations.ts, and tachyon-db's chk_min_rr_ratio CHECK constraint.
// Single source of truth should be a value-level export from tachyon-queue-types
// (which already owns FrameDefaults.minRrRatio's 1.5|2.0|2.5|3.0 union type) — import
// it here instead of re-declaring the literal array.
const MIN_RR_RATIO_OPTIONS = [1.5, 2.0, 2.5, 3.0] as const;

const RECOVERY_MODE_OPTIONS: { value: RecoveryMode; label: string }[] = [
  { value: RecoveryMode.NORMAL, label: "Normal" },
  { value: RecoveryMode.MORE_CONSERVATIVE_2D, label: "More Conservative 2D" },
  { value: RecoveryMode.STAND_DOWN_1W, label: "Stand Down 1W" },
];

function formatPct(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export const SizingRisk = ({
  positionSizingMethod,
  minRrRatio,
  maxDrawdownProtectionPct,
  recoveryMode,
  frameConfig,
  updateField,
  visibleAdvisories,
  handleDismiss,
}: SizingRiskProps) => {
  const theme = Colors[useColorScheme()];

  // Frame-default fallback mirrors WizardContext's own resolution (frame select /
  // draft deserialize) — state should already carry these, this is a display safety net.
  const resolvedPositionSizingMethod =
    positionSizingMethod ?? frameConfig?.defaults.positionSizingMethod ?? null;
  const resolvedMinRrRatio =
    minRrRatio ?? frameConfig?.defaults.minRrRatio ?? null;
  const resolvedMaxDrawdown =
    maxDrawdownProtectionPct ??
    frameConfig?.defaults.maxDrawdownProtectionPct ??
    null;
  const resolvedRecoveryMode =
    recoveryMode ?? frameConfig?.defaults.recoveryMode ?? null;

  return (
    <ForgeSection
      title="Sizing & Risk"
      subtitle="Control how your agent sizes positions and recovers from losses."
    >
      <View style={styles.container}>
        {/* Position Sizing Method */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textPrimary }]}>
            Position Sizing Method
          </Text>
          <View style={styles.segmentedControl}>
            {POSITION_SIZING_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.value}
                style={[
                  styles.segment,
                  {
                    borderColor: theme.inputBorder,
                    backgroundColor:
                      resolvedPositionSizingMethod === opt.value
                        ? theme.electricBlue
                        : theme.background,
                  },
                ]}
                onPress={() => updateField("positionSizingMethod", opt.value)}
              >
                <Text
                  style={[
                    styles.segmentText,
                    {
                      color:
                        resolvedPositionSizingMethod === opt.value
                          ? "#FFFFFF"
                          : theme.textSecondary,
                    },
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {visibleAdvisories
            .filter((a) => a.field === "positionSizingMethod")
            .map((a) => (
              <View key={a.code} style={styles.advisorySpacing}>
                <FrameAdvisoryBanner advisory={a} onDismiss={handleDismiss} />
              </View>
            ))}
        </View>

        {/* Min R/R Ratio — closed set of 4, matches the DB CHECK constraint */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textPrimary }]}>
            Min R/R Ratio
          </Text>
          <View style={styles.segmentedControl}>
            {MIN_RR_RATIO_OPTIONS.map((value) => (
              <TouchableOpacity
                key={value}
                style={[
                  styles.segment,
                  {
                    borderColor: theme.inputBorder,
                    backgroundColor:
                      resolvedMinRrRatio === value
                        ? theme.electricBlue
                        : theme.background,
                  },
                ]}
                onPress={() => updateField("minRrRatio", value)}
              >
                <Text
                  style={[
                    styles.segmentText,
                    {
                      color:
                        resolvedMinRrRatio === value
                          ? "#FFFFFF"
                          : theme.textSecondary,
                    },
                  ]}
                >
                  {value.toFixed(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {visibleAdvisories
            .filter((a) => a.field === "minRrRatio")
            .map((a) => (
              <View key={a.code} style={styles.advisorySpacing}>
                <FrameAdvisoryBanner advisory={a} onDismiss={handleDismiss} />
              </View>
            ))}
        </View>

        {/* Recovery Mode */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textPrimary }]}>
            Recovery Mode
          </Text>
          <View style={styles.segmentedControl}>
            {RECOVERY_MODE_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.value}
                style={[
                  styles.segment,
                  {
                    borderColor: theme.inputBorder,
                    backgroundColor:
                      resolvedRecoveryMode === opt.value
                        ? theme.electricBlue
                        : theme.background,
                  },
                ]}
                onPress={() => updateField("recoveryMode", opt.value)}
              >
                <Text
                  style={[
                    styles.segmentText,
                    {
                      color:
                        resolvedRecoveryMode === opt.value
                          ? "#FFFFFF"
                          : theme.textSecondary,
                    },
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {visibleAdvisories
            .filter((a) => a.field === "recoveryMode")
            .map((a) => (
              <View key={a.code} style={styles.advisorySpacing}>
                <FrameAdvisoryBanner advisory={a} onDismiss={handleDismiss} />
              </View>
            ))}
        </View>

        {/* Max Drawdown Protection — read-only baseline display, Rebuild-only */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textPrimary }]}>
            Max Drawdown Protection
          </Text>
          <View
            style={[
              styles.readOnlyRow,
              {
                borderColor: theme.inputBorder,
                backgroundColor: theme.surface,
              },
            ]}
          >
            <Text style={[styles.readOnlyValue, { color: theme.textPrimary }]}>
              {resolvedMaxDrawdown !== null
                ? formatPct(resolvedMaxDrawdown)
                : "—"}
            </Text>
          </View>
          <Text style={[styles.readOnlyHint, { color: theme.textSecondary }]}>
            Editable via Rebuild only.
          </Text>
        </View>
      </View>
    </ForgeSection>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 28,
    marginTop: 20,
  },
  section: {
    gap: 10,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  segmentedControl: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  segment: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: "500",
  },
  advisorySpacing: {
    marginTop: 4,
  },
  readOnlyRow: {
    height: 44,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: "center",
  },
  readOnlyValue: {
    fontSize: 15,
    fontWeight: "600",
  },
  readOnlyHint: {
    fontSize: 12,
  },
});
