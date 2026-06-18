import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import {
  ConfidenceThreshold,
  EarningsBehavior,
  MarketAwareness,
  RegimeBehavior,
  SignalWeightsInput,
} from "@/generated/graphql";
import { formatEnumLabel } from "@/utils/format-enum-label";
import { formatPct } from "@/utils/format-pct";
import React from "react";
import { EditableGroup } from "./components/EditableGroup";
import { Row } from "./components/Row";

const NOT_SET = "Not set — uses frame default";

interface SignalsSummaryProps {
  marketAwareness: MarketAwareness;
  signalWeights: SignalWeightsInput;
  confidenceThreshold: ConfidenceThreshold | null;
  bullRegimeBehavior: RegimeBehavior | null;
  bearRegimeBehavior: RegimeBehavior | null;
  earningsBehavior: EarningsBehavior | null;
}

export const SignalsSummary = ({
  marketAwareness,
  signalWeights,
  confidenceThreshold,
  bullRegimeBehavior,
  bearRegimeBehavior,
  earningsBehavior,
}: SignalsSummaryProps) => {
  return (
    <ForgeSection title="Signal Tuning" subtitle="Agent signals configuration">
      <EditableGroup
        label="Signal Tuning"
        route="/(agent-forge)/step-3-intelligence"
      >
        <Row
          label="Market awareness"
          value={`Momentum ${formatPct(marketAwareness.momentum)} · Mean reversion ${formatPct(marketAwareness.meanReversion)} · Volatility ${formatPct(marketAwareness.volatility)} · Trend following ${formatPct(marketAwareness.trendFollowing)}`}
        />
        <Row
          label="Signal weights"
          value={`Technicals ${signalWeights.technicals}% · News ${signalWeights.news}% · Fundamentals ${signalWeights.fundamentals}%`}
        />
        <Row
          label="Confidence threshold"
          value={
            confidenceThreshold ? formatEnumLabel(confidenceThreshold) : NOT_SET
          }
          muted={!confidenceThreshold}
        />
        <Row
          label="Bull regime behavior"
          value={
            bullRegimeBehavior ? formatEnumLabel(bullRegimeBehavior) : NOT_SET
          }
          muted={!bullRegimeBehavior}
        />
        <Row
          label="Bear regime behavior"
          value={
            bearRegimeBehavior ? formatEnumLabel(bearRegimeBehavior) : NOT_SET
          }
          muted={!bearRegimeBehavior}
        />
        <Row
          label="Earnings behavior"
          value={earningsBehavior ? formatEnumLabel(earningsBehavior) : NOT_SET}
          muted={!earningsBehavior}
        />
      </EditableGroup>
    </ForgeSection>
  );
};
