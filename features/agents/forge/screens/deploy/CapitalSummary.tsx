import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { capitalize } from "@/utils/capitalize";
import { formatUsd } from "@/utils/format-usd";
import {
  CombatPatience,
  RiskAttitude,
  TradeTempo,
} from "@tachyonapp/tachyon-queue-types/config";
import React from "react";
import { StyleSheet, View } from "react-native";
import { EditableGroup } from "./components/EditableGroup";
import { Row } from "./components/Row";

interface CapitalSummaryProps {
  capitalAllocatedUsd: number;
  dailyMaxLoss: number;
  dailyMaxGain: number | null;
  riskAttitude: RiskAttitude | null;
  tradeTempo: TradeTempo | null;
  combatPatience: CombatPatience | null;
}

export const CapitalSummary = ({
  capitalAllocatedUsd,
  dailyMaxLoss,
  dailyMaxGain,
  riskAttitude,
  tradeTempo,
  combatPatience,
}: CapitalSummaryProps) => {
  const lossHeadline = `${formatUsd(capitalAllocatedUsd)} allocated · exits at -${Math.round(dailyMaxLoss * 100)}% in a day${
    dailyMaxGain !== null
      ? ` · caps gains at +${Math.round(dailyMaxGain * 100)}%`
      : ""
  }`;

  return (
    <ForgeSection title="Capital at Risk" subtitle={lossHeadline}>
      <EditableGroup
        label="Trading Profile"
        route="/(agent-forge)/step-2-trading-profile"
      >
        <View style={styles.section}>
          <Row
            label="Risk profile"
            value={`${riskAttitude ? capitalize(riskAttitude) : "—"} risk · ${
              tradeTempo ? capitalize(tradeTempo) : "—"
            } tempo · ${combatPatience ? capitalize(combatPatience) : "—"} patience`}
          />
        </View>
      </EditableGroup>
    </ForgeSection>
  );
};

const styles = StyleSheet.create({
  section: {
    gap: 14,
  },
});
