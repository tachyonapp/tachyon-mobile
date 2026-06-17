import { WizardState } from "@/context/WizardContext";
import {
  CreateBotDocument,
  type CreateBotMutation,
  type CreateBotMutationVariables,
} from "@/generated/graphql";
import { useMutation } from "@apollo/client/react";

export const useCreateAgent = () => {
  const [create] = useMutation<CreateBotMutation, CreateBotMutationVariables>(
    CreateBotDocument,
  );

  const createAgent = async (config: WizardState) => {
    const {
      name,
      frameName,
      avatarSeed,
      colorway,
      capitalAllocatedUsd,
      riskAttitude,
      tradeTempo,
      combatPatience,
      marketAwareness,
      sectors,
      exitPersonality,
      stopLossStyle,
      dailyMaxLoss,
      dailyMaxGain,
      emotionalControls,
      rulesOfEngagement,
      brain,
      openaiModelVariant,
      anthropicModelVariant,
      groqModelVariant,
      geminiModelVariant,
      signalWeights,
      confidenceThreshold,
      bullRegimeBehavior,
      bearRegimeBehavior,
      earningsBehavior,
      subSectors,
      customWatchlist,
      exclusionList,
      dividendPreference,
      shortInterestSignal,
      positionSizingMethod,
      minRrRatio,
      maxDrawdownProtectionPct,
      recoveryMode,
      sessionPreference,
      dayAvoidance,
      volatilityEnvPreference,
      agentBackground,
      proposalCommunicationStyle,
      winReaction,
      lossReaction,
    } = config;

    const { data } = await create({
      variables: {
        input: {
          name: name,
          frameName: frameName!,
          avatarSeed: avatarSeed,
          colorway: colorway,
          capitalAllocatedUsd: capitalAllocatedUsd,
          riskAttitude: riskAttitude!,
          tradeTempo: tradeTempo!,
          combatPatience: combatPatience!,
          marketAwareness: marketAwareness,
          sectors: sectors,
          exitPersonality: exitPersonality!,
          stopLossStyle: stopLossStyle!,
          dailyMaxLossPct: String(dailyMaxLoss),
          dailyMaxGain:
            dailyMaxGain !== null ? String(dailyMaxGain) : undefined,
          emotionalControls: emotionalControls,
          rulesOfEngagement: rulesOfEngagement,
          brain: {
            brainType: brain.brainType,
            modelId: brain.modelId,
            provider: brain.provider,
            apiKey: brain.apiKey ?? undefined,
            openaiModelVariant: openaiModelVariant ?? undefined,
            anthropicModelVariant: anthropicModelVariant ?? undefined,
            groqModelVariant: groqModelVariant ?? undefined,
            geminiModelVariant: geminiModelVariant ?? undefined,
          },
          signalWeights: signalWeights
            ? {
                technicals: signalWeights.technicals,
                news: signalWeights.news,
                fundamentals: signalWeights.fundamentals,
              }
            : undefined,
          confidenceThreshold: confidenceThreshold ?? undefined,
          bullRegimeBehavior: bullRegimeBehavior ?? undefined,
          bearRegimeBehavior: bearRegimeBehavior ?? undefined,
          earningsBehavior: earningsBehavior ?? undefined,
          subSectors: subSectors.length > 0 ? subSectors : undefined,
          customWatchlist:
            customWatchlist.length > 0 ? customWatchlist : undefined,
          exclusionList: exclusionList.length > 0 ? exclusionList : undefined,
          dividendPreference: dividendPreference ?? undefined,
          shortInterestSignal: shortInterestSignal ?? undefined,
          positionSizingMethod: positionSizingMethod ?? undefined,
          minRrRatio: minRrRatio ?? undefined,
          maxDrawdownProtectionPct: maxDrawdownProtectionPct ?? undefined,
          recoveryMode: recoveryMode ?? undefined,
          sessionPreference: sessionPreference ?? undefined,
          dayAvoidance: dayAvoidance.length > 0 ? dayAvoidance : undefined,
          volatilityEnvPreference: volatilityEnvPreference ?? undefined,
          agentBackground: agentBackground || undefined,
          proposalCommunicationStyle: proposalCommunicationStyle ?? undefined,
          winReaction: winReaction ?? undefined,
          lossReaction: lossReaction ?? undefined,
        },
      },
    });
    return data;
  };

  return { createAgent };
};
