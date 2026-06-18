import type { WizardState } from "@/context/WizardContext";
import { ForgeOptionCard } from "@/features/agents/forge/components/ForgeOptionCard";
import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { FrameAdvisoryBanner } from "@/features/agents/forge/components/FrameAdvisoryBanner";
import {
  FrameAdvisory,
  RegimeBehavior,
} from "@tachyonapp/tachyon-queue-types/config";
import React from "react";
import { StyleSheet, View } from "react-native";

interface ConditionsProps {
  visibleAdvisories: FrameAdvisory[];
  bullRegimeBehavior: RegimeBehavior | null;
  bearRegimeBehavior: RegimeBehavior | null;
  updateField: <K extends keyof WizardState>(
    field: K,
    value: WizardState[K],
  ) => void;
  handleDismiss: (code: string) => void;
}

const BEHAVIOR_OPTIONS: {
  value: RegimeBehavior;
  label: string;
  description: string;
}[] = [
  {
    value: RegimeBehavior.NO_CHANGE,
    label: "No Change",
    description: "Trades at normal parameters regardless of market conditions.",
  },
  {
    value: RegimeBehavior.SIZE_UP,
    label: "Size Up",
    description: "Increases position size and scan frequency.",
  },
  {
    value: RegimeBehavior.SIZE_DOWN,
    label: "Size Down",
    description:
      "Reduces position size. Resumes full size when regime normalizes.",
  },
  {
    value: RegimeBehavior.PAUSE,
    label: "Pause",
    description:
      "Halts all proposals. Resumes automatically when regime improves.",
  },
];

export const Conditions = ({
  visibleAdvisories,
  bullRegimeBehavior,
  bearRegimeBehavior,
  updateField,
  handleDismiss,
}: ConditionsProps) => {
  return (
    <ForgeSection
      title="Market Conditions"
      subtitle="How should your agent respond to market conditions?"
      tooltip={{
        title: "Market Conditions",
        body: "Set your agent's behavior independently for bull and bear market regimes. No Change means it trades normally. Size Up increases position size and frequency. Size Down reduces position size. Pause halts all proposals until the regime changes.",
      }}
    >
      <View style={styles.container}>
        <ForgeSection
          title="In Bull Markets"
          subtitle="When the broad market is in a bullish regime"
        >
          <View style={styles.options}>
            {BEHAVIOR_OPTIONS.map((opt) => (
              <ForgeOptionCard
                key={`bull-${opt.value}`}
                label={opt.label}
                description={opt.description}
                selected={bullRegimeBehavior === opt.value}
                onSelect={() => updateField("bullRegimeBehavior", opt.value)}
              />
            ))}
          </View>
        </ForgeSection>

        <ForgeSection
          title="In Bear Markets"
          subtitle="When the broad market is in a bearish regime"
        >
          <View style={styles.options}>
            {BEHAVIOR_OPTIONS.map((opt) => (
              <ForgeOptionCard
                key={`bear-${opt.value}`}
                label={opt.label}
                description={opt.description}
                selected={bearRegimeBehavior === opt.value}
                onSelect={() => updateField("bearRegimeBehavior", opt.value)}
              />
            ))}
          </View>
        </ForgeSection>

        {visibleAdvisories
          .filter(
            (a) =>
              a.field === "bullRegimeBehavior" ||
              a.field === "bearRegimeBehavior",
          )
          .map((a) => (
            <View key={a.code} style={styles.advisorySpacing}>
              <FrameAdvisoryBanner advisory={a} onDismiss={handleDismiss} />
            </View>
          ))}
      </View>
    </ForgeSection>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 24,
    marginTop: 20,
  },
  options: {
    gap: 8,
    marginTop: 12,
  },
  advisorySpacing: {
    marginTop: 8,
  },
});
