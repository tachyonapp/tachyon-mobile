import { useWizard } from "@/context/WizardContext";
import { ForgeNavBar } from "@/features/agents/forge/components/ForgeNavBar";
import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { DeploySummary } from "./Summary";

import { useCreateAgent } from "@/api/useCreateAgent";
import { BrainType } from "@/generated/graphql";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Deploy, DeployError } from "./Deploy";

export default function Deployer() {
  const { state, clearDraft } = useWizard();
  const router = useRouter();

  const [deploying, setDeploying] = useState(false);
  const [deployError, setDeployError] = useState<DeployError | null>(null);

  const { createAgent } = useCreateAgent();

  const canDeploy =
    state.name.trim().length > 0 &&
    !!state.colorway &&
    state.frameName !== null &&
    state.riskAttitude !== null &&
    state.tradeTempo !== null &&
    state.combatPatience !== null &&
    state.sectors.length > 0 &&
    state.exitPersonality !== null &&
    state.stopLossStyle !== null &&
    (state.brain.brainType === BrainType.TachyonHosted ||
      state.brain.apiKey !== null);

  async function handleDeploy() {
    if (deploying) return;
    setDeploying(true);
    setDeployError(null);

    try {
      const data = await createAgent(state);

      if (data) {
        await clearDraft();
        router.replace("/(tabs)/feed");
      }
    } catch (err) {
      const gqlErrors: { extensions?: { code?: string } }[] =
        (err as any)?.graphQLErrors ?? [];
      const rateLimited = gqlErrors.some(
        (e) => e.extensions?.code === "RATE_LIMITED",
      );
      setDeployError(
        rateLimited ? { kind: "rate_limited" } : { kind: "network" },
      );
      setDeploying(false);
    }
  }

  return (
    <>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.scrollContent}
      >
        <ForgeSection
          title="Review"
          subtitle="This is your final agent configuration"
        >
          <></>
        </ForgeSection>
        <DeploySummary state={state} />
        <View>
          <Deploy
            deploying={deploying}
            canDeploy={canDeploy}
            deployError={deployError}
            handleDeploy={handleDeploy}
          />
        </View>
      </ScrollView>

      <ForgeNavBar onBack={() => router.back()} />
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: 16,
    gap: 28,
    paddingBottom: 16,
  },
});
