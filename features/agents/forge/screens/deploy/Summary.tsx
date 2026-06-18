import { CollapsibleSection } from "@/components/ui/CollapsibleSection";
import { type WizardState } from "@/context/WizardContext";
import LottieView from "lottie-react-native";
import React from "react";
import { StyleSheet, View } from "react-native";
import { CapitalSummary } from "./CapitalSummary";
import { PersonalitySummary } from "./PersonalitySummary";
import { SafetySystemsSummary } from "./SafetySystemsSummary";
import { SectorsSummary } from "./SectorsSummary";
import { SignalsSummary } from "./SignalsSummary";
import { TimingSummary } from "./TimingSummary";

import { ModelSummary } from "./ModelSummary";

const POD_ANIMATION = require("@/assets/animations/pod.json");

interface DeploySummaryProps {
  state: WizardState;
}

export function DeploySummary({ state }: DeploySummaryProps) {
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

      <PersonalitySummary
        frameName={state.frameName}
        name={state.name}
        agentBackground={state.agentBackground}
        proposalCommunicationStyle={state.proposalCommunicationStyle}
      />

      <CapitalSummary
        capitalAllocatedUsd={state.capitalAllocatedUsd}
        dailyMaxGain={state.dailyMaxGain}
        dailyMaxLoss={state.dailyMaxLoss}
        riskAttitude={state.riskAttitude}
        tradeTempo={state.tradeTempo}
        combatPatience={state.combatPatience}
      />

      <SafetySystemsSummary
        stopLossStyle={state.stopLossStyle}
        exitPersonality={state.exitPersonality}
        emotionalControls={state.emotionalControls}
        rulesOfEngagement={state.rulesOfEngagement}
        maxDrawdownProtectionPct={state.maxDrawdownProtectionPct}
        positionSizingMethod={state.positionSizingMethod}
        minRrRatio={state.minRrRatio}
        recoveryMode={state.recoveryMode}
      />

      <SectorsSummary
        sectors={state.sectors}
        subSectors={state.subSectors}
        customWatchlist={state.customWatchlist}
        exclusionList={state.exclusionList}
        dividendPreference={state.dividendPreference}
        shortInterestSignal={state.shortInterestSignal}
      />

      <TimingSummary
        sessionPreference={state.sessionPreference}
        dayAvoidance={state.dayAvoidance}
        volatilityEnvPreference={state.volatilityEnvPreference}
      />

      <CollapsibleSection
        title="Advanced Configuration"
        subtitle="Signal tuning, AI model, and personality"
      >
        <SignalsSummary
          marketAwareness={state.marketAwareness}
          signalWeights={state.signalWeights}
          confidenceThreshold={state.confidenceThreshold}
          bullRegimeBehavior={state.bullRegimeBehavior}
          bearRegimeBehavior={state.bearRegimeBehavior}
          earningsBehavior={state.earningsBehavior}
        />

        <ModelSummary brain={state.brain} />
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
});
