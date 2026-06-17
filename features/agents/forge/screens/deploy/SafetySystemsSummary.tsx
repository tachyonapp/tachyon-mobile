import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import {
  EmotionalControlsInput,
  ExitPersonalityInput,
  PositionSizingMethod,
  RecoveryMode,
  RulesOfEngagementInput,
  StopLossStyleInput,
} from "@/generated/graphql";
import { formatEnumLabel } from "@/utils/format-enum-label";
import { formatPct } from "@/utils/format-pct";
import React from "react";
import { StyleSheet, View } from "react-native";
import { EditableGroup } from "./components/EditableGroup";
import { Row } from "./components/Row";

interface SafetySystemsSummaryProps {
  stopLossStyle: StopLossStyleInput | null;
  exitPersonality: ExitPersonalityInput | null;
  emotionalControls: EmotionalControlsInput;
  rulesOfEngagement: RulesOfEngagementInput;
  maxDrawdownProtectionPct: number | null;
  positionSizingMethod: PositionSizingMethod | null;
  minRrRatio: number | null;
  recoveryMode: RecoveryMode | null;
}

const NOT_SET = "Not set — uses frame default";

export const SafetySystemsSummary = ({
  stopLossStyle,
  exitPersonality,
  emotionalControls,
  rulesOfEngagement,
  maxDrawdownProtectionPct,
  positionSizingMethod,
  minRrRatio,
  recoveryMode,
}: SafetySystemsSummaryProps) => {
  return (
    <ForgeSection
      title="Guardrails"
      subtitle="Protections & Advanced Risk Controls"
    >
      <EditableGroup
        label="Safety Systems"
        route="/(agent-forge)/step-5-protection"
      >
        <Row
          label="Stop-loss style"
          value={stopLossStyle ? formatEnumLabel(stopLossStyle.name) : "—"}
        />
        <Row
          label="Exit personality"
          value={exitPersonality ? formatEnumLabel(exitPersonality.name) : "—"}
        />
        <Row
          label="Freeze after losses"
          value={
            emotionalControls.freezeAfterLosses !== null
              ? `Pauses after ${emotionalControls.freezeAfterLosses} losses in a row`
              : "Off"
          }
          muted={emotionalControls.freezeAfterLosses === null}
        />
        <Row
          label="Cooldown after volatility spike"
          value={emotionalControls.cooldownAfterVolatility ? "On" : "Off"}
          muted={!emotionalControls.cooldownAfterVolatility}
        />
        <Row
          label="Stand down after noon if losing"
          value={emotionalControls.standDownAfterNoonIfLosing ? "On" : "Off"}
          muted={!emotionalControls.standDownAfterNoonIfLosing}
        />
        <Row
          label="Overnight holds"
          value={
            rulesOfEngagement.overnightHoldAllowed
              ? "Allowed"
              : "Not allowed — exits before close"
          }
        />
        <Row
          label="Same-day exits"
          value={
            rulesOfEngagement.noSameDayExitUnlessStopLoss
              ? "Only via stop-loss"
              : "Allowed anytime"
          }
        />
        <View style={styles.group}>
          <View style={styles.rows}>
            <Row
              label="Max drawdown protection"
              value={
                maxDrawdownProtectionPct !== null
                  ? formatPct(maxDrawdownProtectionPct)
                  : NOT_SET
              }
              muted={maxDrawdownProtectionPct === null}
            />
            <Row
              label="Position sizing method"
              value={
                positionSizingMethod
                  ? formatEnumLabel(positionSizingMethod)
                  : NOT_SET
              }
              muted={!positionSizingMethod}
            />
            <Row
              label="Minimum risk/reward ratio"
              value={minRrRatio !== null ? `${minRrRatio}:1` : NOT_SET}
              muted={minRrRatio === null}
            />
            <Row
              label="Recovery mode"
              value={recoveryMode ? formatEnumLabel(recoveryMode) : NOT_SET}
              muted={!recoveryMode}
            />
          </View>
        </View>
      </EditableGroup>
    </ForgeSection>
  );
};

const styles = StyleSheet.create({
  section: {
    gap: 14,
  },
  group: {
    gap: 10,
  },
  rows: {
    gap: 14,
  },
});
