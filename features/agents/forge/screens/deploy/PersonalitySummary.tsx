import { Colors } from "@/constants/theme";
import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { formatEnumLabel } from "@/utils/format-enum-label";
import {
  BotFrameName,
  FRAME_CONFIG,
  ProposalCommunicationStyle,
} from "@tachyonapp/tachyon-queue-types/config";
import React from "react";
import { StyleSheet, Text } from "react-native";

import { EditableGroup } from "./components/EditableGroup";
import { Row } from "./components/Row";

const NOT_SET = "Not set — uses frame default";

interface PersonalitySummaryProps {
  frameName: BotFrameName | null;
  name: string;
  agentBackground: string;
  proposalCommunicationStyle: ProposalCommunicationStyle | null;
}

export const PersonalitySummary = ({
  frameName,
  name,
  agentBackground,
  proposalCommunicationStyle,
}: PersonalitySummaryProps) => {
  const theme = Colors[useColorScheme()];
  const frameConfig = frameName ? FRAME_CONFIG[frameName] : null;

  return (
    <ForgeSection title="Personality" subtitle="">
      <EditableGroup
        label={name.trim() || "Unnamed agent"}
        route="/(agent-forge)/step-1-identity"
      >
        {frameConfig && (
          <Text style={[styles.agentFrame, { color: frameConfig.colorway }]}>
            {frameConfig.strategyName}
          </Text>
        )}
        <Row
          label="Agent background"
          value={agentBackground.trim() || "Not set"}
          muted={!agentBackground.trim()}
        />
        <Row
          label="Communication style"
          value={
            proposalCommunicationStyle
              ? formatEnumLabel(proposalCommunicationStyle)
              : NOT_SET
          }
          muted={!proposalCommunicationStyle}
        />
      </EditableGroup>
    </ForgeSection>
  );
};

const styles = StyleSheet.create({
  agentFrame: {
    fontSize: 14,
    fontWeight: "600",
  },
  agentName: {
    fontSize: 15,
    fontWeight: "300",
  },
});
