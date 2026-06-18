import { useWizard } from "@/context/WizardContext";
import { ForgeNavBar } from "@/features/agents/forge/components/ForgeNavBar";
import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { BalanceDocument, type BalanceQuery } from "@/generated/graphql";
import { useQuery } from "@apollo/client/react";
import { FRAME_CONFIG } from "@tachyonapp/tachyon-queue-types/config";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Keyboard, Pressable, ScrollView, StyleSheet } from "react-native";
import { Allocation } from "./Allocation";
import { Patience } from "./Patience";
import { RiskProfile } from "./RiskProfile";
import { Tempo } from "./Tempo";

export default function TradingProfile() {
  const { state, updateField, persistDraft } = useWizard();
  const router = useRouter();
  const { fromReview } = useLocalSearchParams<{ fromReview?: string }>();
  const isEditingFromReview = fromReview === "1";

  const { data: balanceData } = useQuery<BalanceQuery>(BalanceDocument, {
    fetchPolicy: "cache-first",
  });
  const userCashBalance = parseFloat(
    (balanceData?.balance?.cashBalance as string | null | undefined) ?? "0",
  );

  const frameConfig = state.frameName ? FRAME_CONFIG[state.frameName] : null;

  const combatComplete =
    !!state.riskAttitude && !!state.tradeTempo && !!state.combatPatience;

  async function handleNext() {
    await persistDraft();
    if (isEditingFromReview) {
      router.back();
      return;
    }
    router.push("/(agent-forge)/step-3-intelligence");
  }

  async function handleBack() {
    await persistDraft();
    router.back();
  }

  return (
    <>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.scrollContent}
      >
        <Pressable onPress={() => Keyboard.dismiss()}>
          <ForgeSection
            title="Trade Profile"
            subtitle="How your agent sizes and times its trades."
          >
            <></>
          </ForgeSection>

          <RiskProfile
            riskAttitude={state.riskAttitude}
            updateField={updateField}
          />

          <Tempo tradeTempo={state.tradeTempo} updateField={updateField} />

          <Patience
            combatPatience={state.combatPatience}
            updateField={updateField}
          />

          <Allocation
            combatComplete={combatComplete}
            capitalAllocatedUsd={state.capitalAllocatedUsd}
            updateField={updateField}
            existingAllocationTotal={state.existingAllocationTotal}
            userCashBalance={userCashBalance}
            frameName={frameConfig?.gamifiedName ?? null}
          />
        </Pressable>
      </ScrollView>

      <ForgeNavBar
        onBack={handleBack}
        onNext={handleNext}
        nextDisabled={!combatComplete}
        nextLabel={isEditingFromReview ? "Save & Return" : undefined}
      />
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
