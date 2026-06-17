import { CollapsibleSection } from "@/components/ui/CollapsibleSection";
import { Colors } from "@/constants/theme";
import { type WizardState } from "@/context/WizardContext";
import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { BrainType, SectorFilter } from "@/generated/graphql";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { formatList } from "@/utils/format-list";
import { formatPct } from "@/utils/format-pct";
import { formatUsd } from "@/utils/format-usd";
import { FRAME_CONFIG } from "@tachyonapp/tachyon-queue-types/config";
import LottieView from "lottie-react-native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Row } from "./components/Row";

const POD_ANIMATION = require("@/assets/animations/pod.json");

const SECTOR_LABELS: Partial<Record<SectorFilter, string>> = {
  [SectorFilter.Tech]: "Tech",
  [SectorFilter.Energy]: "Energy",
  [SectorFilter.Financials]: "Financials",
  [SectorFilter.Healthcare]: "Healthcare",
  [SectorFilter.EtfsOnly]: "ETFs Only",
  [SectorFilter.MegaCapsOnly]: "Mega Caps Only",
  [SectorFilter.LiquidLargeCaps]: "Liquid Large Caps",
  [SectorFilter.Any]: "Any sector",
};

const NOT_SET = "Not set — uses frame default";

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function formatEnumLabel(s: string): string {
  return s
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function Headline({ text }: { text: string }) {
  const theme = Colors[useColorScheme()];
  return (
    <Text style={[styles.headline, { color: theme.textPrimary }]}>{text}</Text>
  );
}

interface DeploySummaryProps {
  state: WizardState;
}

export function DeploySummary({ state }: DeploySummaryProps) {
  const theme = Colors[useColorScheme()];
  const frameConfig = state.frameName ? FRAME_CONFIG[state.frameName] : null;

  const brainLabel =
    state.brain.brainType === BrainType.TachyonHosted
      ? "Tachyon AI"
      : state.brain.provider
        ? capitalize(state.brain.provider)
        : "BYOK";

  const sectorLabels = state.sectors.map(
    (s) => SECTOR_LABELS[s] ?? formatEnumLabel(s),
  );

  const lossHeadline = `${formatUsd(state.capitalAllocatedUsd)} allocated · exits at -${Math.round(state.dailyMaxLoss * 100)}% in a day${
    state.dailyMaxGain !== null
      ? ` · caps gains at +${Math.round(state.dailyMaxGain * 100)}%`
      : ""
  }`;

  return (
    <View>
      <View style={styles.animationArea}>
        <LottieView
          source={POD_ANIMATION}
          autoPlay
          loop
          style={{ width: 160, height: 160 }}
        />
      </View>

      <ForgeSection title="Personality" subtitle="">
        <Text style={[styles.agentName, { color: theme.textPrimary }]}>
          Name: {state.name.trim() || "Unnamed agent"}
        </Text>
        {frameConfig && (
          <Text style={[styles.agentFrame, { color: frameConfig.colorway }]}>
            {frameConfig.strategyName}
          </Text>
        )}
      </ForgeSection>

      <ForgeSection
        title="Capital at Risk"
        subtitle="What can happen to your money"
      >
        <View style={styles.section}>
          <Headline text={lossHeadline} />
          <Row
            label="Risk profile"
            value={`${state.riskAttitude ? capitalize(state.riskAttitude) : "—"} risk · ${
              state.tradeTempo ? capitalize(state.tradeTempo) : "—"
            } tempo · ${state.combatPatience ? capitalize(state.combatPatience) : "—"} patience`}
          />
          <Row
            label="Stop-loss style"
            value={
              state.stopLossStyle
                ? formatEnumLabel(state.stopLossStyle.name)
                : "—"
            }
          />
          <Row
            label="Exit personality"
            value={
              state.exitPersonality
                ? formatEnumLabel(state.exitPersonality.name)
                : "—"
            }
          />
          <Row
            label="Max drawdown protection"
            value={
              state.maxDrawdownProtectionPct !== null
                ? formatPct(state.maxDrawdownProtectionPct)
                : NOT_SET
            }
            muted={state.maxDrawdownProtectionPct === null}
          />
          <Row
            label="Position sizing method"
            value={
              state.positionSizingMethod
                ? formatEnumLabel(state.positionSizingMethod)
                : NOT_SET
            }
            muted={!state.positionSizingMethod}
          />
          <Row
            label="Minimum risk/reward ratio"
            value={
              state.minRrRatio !== null ? `${state.minRrRatio}:1` : NOT_SET
            }
            muted={state.minRrRatio === null}
          />
          <Row
            label="Recovery mode"
            value={
              state.recoveryMode ? formatEnumLabel(state.recoveryMode) : NOT_SET
            }
            muted={!state.recoveryMode}
          />
          <Row
            label="Freeze after losses"
            value={
              state.emotionalControls.freezeAfterLosses !== null
                ? `Pauses after ${state.emotionalControls.freezeAfterLosses} losses in a row`
                : "Off"
            }
            muted={state.emotionalControls.freezeAfterLosses === null}
          />
          <Row
            label="Cooldown after volatility spike"
            value={
              state.emotionalControls.cooldownAfterVolatility ? "On" : "Off"
            }
            muted={!state.emotionalControls.cooldownAfterVolatility}
          />
          <Row
            label="Stand down after noon if losing"
            value={
              state.emotionalControls.standDownAfterNoonIfLosing ? "On" : "Off"
            }
            muted={!state.emotionalControls.standDownAfterNoonIfLosing}
          />
          <Row
            label="Overnight holds"
            value={
              state.rulesOfEngagement.overnightHoldAllowed
                ? "Allowed"
                : "Not allowed — exits before close"
            }
          />
          <Row
            label="Same-day exits"
            value={
              state.rulesOfEngagement.noSameDayExitUnlessStopLoss
                ? "Only via stop-loss"
                : "Allowed anytime"
            }
          />
        </View>
      </ForgeSection>

      <ForgeSection
        title="Scope of Action"
        subtitle="What your agent is allowed to trade"
      >
        <View style={styles.section}>
          <Row
            label="Sectors"
            value={formatList(sectorLabels, "None selected")}
          />
          <Row
            label="Sub-sectors"
            value={formatList(
              state.subSectors,
              "All sub-sectors within selected sectors",
            )}
          />
          <Row
            label="Custom watchlist"
            value={formatList(
              state.customWatchlist,
              "None — scans full sector universe",
            )}
          />
          <Row
            label="Exclusion list"
            value={formatList(state.exclusionList, "None")}
          />
          <Row
            label="Dividend preference"
            value={
              state.dividendPreference
                ? formatEnumLabel(state.dividendPreference)
                : "No preference"
            }
          />
          <Row
            label="Short interest signal"
            value={
              state.shortInterestSignal
                ? formatEnumLabel(state.shortInterestSignal)
                : "Ignored"
            }
          />
          <Row
            label="Session preference"
            value={
              state.sessionPreference
                ? formatEnumLabel(state.sessionPreference)
                : NOT_SET
            }
            muted={!state.sessionPreference}
          />
          <Row
            label="Day avoidance"
            value={formatList(
              state.dayAvoidance.map(formatEnumLabel),
              "Trades every day",
            )}
          />
          <Row
            label="Volatility environment"
            value={
              state.volatilityEnvPreference
                ? formatEnumLabel(state.volatilityEnvPreference)
                : NOT_SET
            }
            muted={!state.volatilityEnvPreference}
          />
        </View>
      </ForgeSection>

      <CollapsibleSection
        title="Advanced Configuration"
        subtitle="Signal tuning, AI brain, and personality"
      >
        <Row
          label="Market awareness"
          value={`Momentum ${formatPct(state.marketAwareness.momentum)} · Mean reversion ${formatPct(state.marketAwareness.meanReversion)} · Volatility ${formatPct(state.marketAwareness.volatility)} · Trend following ${formatPct(state.marketAwareness.trendFollowing)}`}
        />
        <Row
          label="Signal weights"
          value={`Technicals ${state.signalWeights.technicals}% · News ${state.signalWeights.news}% · Fundamentals ${state.signalWeights.fundamentals}%`}
        />
        <Row
          label="Confidence threshold"
          value={
            state.confidenceThreshold
              ? formatEnumLabel(state.confidenceThreshold)
              : NOT_SET
          }
          muted={!state.confidenceThreshold}
        />
        <Row
          label="Bull regime behavior"
          value={
            state.bullRegimeBehavior
              ? formatEnumLabel(state.bullRegimeBehavior)
              : NOT_SET
          }
          muted={!state.bullRegimeBehavior}
        />
        <Row
          label="Bear regime behavior"
          value={
            state.bearRegimeBehavior
              ? formatEnumLabel(state.bearRegimeBehavior)
              : NOT_SET
          }
          muted={!state.bearRegimeBehavior}
        />
        <Row
          label="Earnings behavior"
          value={
            state.earningsBehavior
              ? formatEnumLabel(state.earningsBehavior)
              : NOT_SET
          }
          muted={!state.earningsBehavior}
        />
        <Row
          label="AI brain"
          value={
            state.brain.brainType === BrainType.TachyonHosted
              ? brainLabel
              : `${brainLabel} · ${state.brain.modelId}`
          }
        />
        <Row
          label="Agent background"
          value={state.agentBackground.trim() || "Not set"}
          muted={!state.agentBackground.trim()}
        />
        <Row
          label="Communication style"
          value={
            state.proposalCommunicationStyle
              ? formatEnumLabel(state.proposalCommunicationStyle)
              : NOT_SET
          }
          muted={!state.proposalCommunicationStyle}
        />
        <Row
          label="Win reaction"
          value={state.winReaction ? `"${state.winReaction}"` : "Not set"}
          muted={!state.winReaction}
        />
        <Row
          label="Loss reaction"
          value={state.lossReaction ? `"${state.lossReaction}"` : "Not set"}
          muted={!state.lossReaction}
        />
      </CollapsibleSection>
    </View>
  );
}

const styles = StyleSheet.create({
  animationArea: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    marginBottom: 4,
  },
  agentName: {
    fontSize: 15,
    fontWeight: "300",
  },
  agentFrame: {
    fontSize: 14,
    fontWeight: "600",
  },
  section: {
    gap: 14,
  },
  headline: {
    fontSize: 17,
    fontWeight: "700",
    lineHeight: 24,
  },
});
