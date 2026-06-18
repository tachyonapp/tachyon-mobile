import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { formatEnumLabel } from "@/utils/format-enum-label";
import { formatList } from "@/utils/format-list";
import {
  SessionPreference,
  VolatilityEnvPreference,
} from "@tachyonapp/tachyon-queue-types/config";
import React from "react";
import { StyleSheet, View } from "react-native";
import { EditableGroup } from "./components/EditableGroup";
import { Row } from "./components/Row";

const NOT_SET = "Not set — uses frame default";

interface TimingSummaryProps {
  sessionPreference: SessionPreference | null;
  dayAvoidance: string[];
  volatilityEnvPreference: VolatilityEnvPreference | null;
}

export const TimingSummary = ({
  sessionPreference,
  dayAvoidance,
  volatilityEnvPreference,
}: TimingSummaryProps) => {
  return (
    <ForgeSection
      title="Environment"
      subtitle="when your agent is allowed to trade"
    >
      <View style={styles.section}>
        <EditableGroup label="Timing" route="/(agent-forge)/step-6-timing">
          <Row
            label="Session preference"
            value={
              sessionPreference ? formatEnumLabel(sessionPreference) : NOT_SET
            }
            muted={!sessionPreference}
          />
          <Row
            label="Day avoidance"
            value={formatList(
              dayAvoidance.map(formatEnumLabel),
              "Trades every day",
            )}
          />
          <Row
            label="Volatility environment"
            value={
              volatilityEnvPreference
                ? formatEnumLabel(volatilityEnvPreference)
                : NOT_SET
            }
            muted={!volatilityEnvPreference}
          />
        </EditableGroup>
      </View>
    </ForgeSection>
  );
};

const styles = StyleSheet.create({
  section: {
    gap: 14,
  },
});
