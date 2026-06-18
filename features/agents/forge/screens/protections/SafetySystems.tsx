import { EducationalTooltip } from "@/components/ui/EducationalTooltip";
import { PillSlider } from "@/components/ui/PillSlider";
import { Colors } from "@/constants/theme";
import { ForgeOptionCard } from "@/features/agents/forge/components/ForgeOptionCard";
import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import {
  StopStyleName,
  type EmotionalControlsInput,
  type StopLossStyleInput,
} from "@/generated/graphql";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useState } from "react";
import {
  LayoutChangeEvent,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

interface SafetySystemsProps {
  frameName: string;
  dailyMaxLossPct: number;
  onDailyMaxLossChange: (v: number) => void;
  dailyMaxLossBounds: { minPct: number; maxPct: number };
  capitalAllocatedUsd: number;
  userCashBalance: number;
  dailyMaxGain: number | null;
  onDailyMaxGainChange: (v: number | null) => void;
  stopLossStyle: StopLossStyleInput | null;
  onStopLossStyleChange: (v: StopLossStyleInput) => void;
  emotionalControls: EmotionalControlsInput;
  onEmotionalControlsChange: (v: EmotionalControlsInput) => void;
  exitSet: boolean;
}

const STOP_LOSS_OPTIONS: {
  name: StopStyleName;
  label: string;
  description: string;
}[] = [
  {
    name: StopStyleName.Hard,
    label: "Hard Stop",
    description:
      "Fixed stop-loss level. Exits immediately when hit, no exceptions.",
  },
  {
    name: StopStyleName.Flexible,
    label: "Flexible Stop",
    description:
      "Adapts to volatility. Gives the trade room to breathe within limits.",
  },
  {
    name: StopStyleName.Adaptive,
    label: "Adaptive Stop",
    description:
      "Trails price as it moves in your favor. Locks in gains dynamically.",
  },
];

function formatUsd(amount: number): string {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function SafetySystems({
  frameName,
  dailyMaxLossPct,
  onDailyMaxLossChange,
  dailyMaxLossBounds,
  capitalAllocatedUsd,
  userCashBalance,
  dailyMaxGain,
  onDailyMaxGainChange,
  stopLossStyle,
  onStopLossStyleChange,
  emotionalControls,
  onEmotionalControlsChange,
  exitSet,
}: SafetySystemsProps) {
  const theme = Colors[useColorScheme()];
  const [trackWidth, setTrackWidth] = useState(0);
  const [gainInput, setGainInput] = useState(
    dailyMaxGain !== null ? String(dailyMaxGain) : "",
  );

  function handleLayout(e: LayoutChangeEvent) {
    setTrackWidth(e.nativeEvent.layout.width);
  }

  function handleGainInputEnd() {
    const parsed = parseFloat(gainInput);
    onDailyMaxGainChange(isNaN(parsed) || gainInput === "" ? null : parsed);
  }

  const lossUsd =
    capitalAllocatedUsd > 0
      ? formatUsd(dailyMaxLossPct * capitalAllocatedUsd)
      : null;

  const lossMinPct = Math.round(dailyMaxLossBounds.minPct * 100);
  const lossMaxPct = Math.round(dailyMaxLossBounds.maxPct * 100);

  return (
    <ForgeSection
      title="Safety Systems"
      subtitle="Configure safety limits to protect your allocated capital."
      tooltip={{
        title: "Safety Systems",
        body: "Safety systems are hard limits that cap your downside and override your agent's signals when risk thresholds are hit. The daily loss limit halts all activity once losses reach the set percentage of your allocated capital. Stop-loss style controls how individual trades are exited. Emotional controls add circuit-breakers that pause your agent during losing streaks or volatile market conditions.",
      }}
      locked={!exitSet}
      lockedMessage="Choose an exit strategy first."
    >
      <View style={styles.container}>
        <View style={styles.section}>
          <View style={styles.lossValueRow}>
            <Text style={[styles.lossValue, { color: theme.textPrimary }]}>
              {Math.round(dailyMaxLossPct * 100)}%
            </Text>
            {lossUsd ? (
              <Text style={[styles.lossUsd, { color: theme.textSecondary }]}>
                ≈ {lossUsd} based on your allocation
              </Text>
            ) : (
              <Text style={[styles.lossUsd, { color: theme.textSecondary }]}>
                % of your allocated capital
              </Text>
            )}
          </View>
          <View onLayout={handleLayout}>
            <PillSlider
              value={dailyMaxLossPct}
              min={dailyMaxLossBounds.minPct}
              max={dailyMaxLossBounds.maxPct}
              onChange={onDailyMaxLossChange}
              fillColor={theme.danger}
              trackWidth={trackWidth}
            />
          </View>
          <Text style={[styles.boundsHint, { color: theme.textSecondary }]}>
            {lossMinPct}%–{lossMaxPct}% for {frameName}
          </Text>
        </View>

        {/* 2. Daily Max Gain */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textPrimary }]}>
            Daily Gain Cap (optional)
          </Text>
          <TextInput
            style={[
              styles.textInput,
              {
                borderColor: theme.inputBorder,
                color: theme.textPrimary,
                backgroundColor: theme.inputBackground,
              },
            ]}
            value={gainInput}
            onChangeText={setGainInput}
            onEndEditing={handleGainInputEnd}
            placeholder="e.g. 0.05 for a 5% cap. Leave blank for no cap."
            placeholderTextColor={theme.textDisabled}
            keyboardType="decimal-pad"
            returnKeyType="done"
            autoCorrect={false}
          />
        </View>

        {/* 3. Stop-loss style */}
        <View style={styles.section}>
          <View style={styles.labelRow}>
            <Text style={[styles.sectionLabel, { color: theme.textPrimary }]}>
              Stop-Loss Style
            </Text>
            <EducationalTooltip
              title="What is a stop-loss?"
              body="A stop-loss is a price level that automatically triggers an exit on a losing trade, capping how much you can lose on a single position. Once price falls to that level, your agent generates an exit proposal instead of waiting for conditions to improve. The style you choose below controls how that level behaves: fixed and immediate, adaptive to volatility, or trailing price to lock in gains as a trade moves in your favor."
            />
          </View>
          <View style={styles.optionCards}>
            {STOP_LOSS_OPTIONS.map((opt) => (
              <ForgeOptionCard
                key={opt.name}
                label={opt.label}
                description={opt.description}
                selected={stopLossStyle?.name === opt.name}
                onSelect={() => onStopLossStyleChange({ name: opt.name })}
              />
            ))}
          </View>
        </View>

        {/* 4. Emotional Controls */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.textPrimary }]}>
            Emotional Controls
          </Text>
          <View style={styles.toggleGroup}>
            {/* Freeze after N losses */}
            <View style={styles.toggleRow}>
              <View style={styles.toggleLabelGroup}>
                <Text
                  style={[styles.toggleLabel, { color: theme.textPrimary }]}
                >
                  Freeze after losses
                </Text>
                {emotionalControls.freezeAfterLosses !== null && (
                  <TextInput
                    style={[
                      styles.nInput,
                      {
                        borderColor: theme.electricBlue,
                        color: theme.textPrimary,
                        backgroundColor: theme.inputBackground,
                      },
                    ]}
                    value={String(emotionalControls.freezeAfterLosses ?? "")}
                    onChangeText={(t) => {
                      const n = parseInt(t, 10);
                      onEmotionalControlsChange({
                        ...emotionalControls,
                        freezeAfterLosses: isNaN(n)
                          ? 1
                          : Math.min(5, Math.max(1, n)),
                      });
                    }}
                    keyboardType="number-pad"
                    maxLength={1}
                    editable={emotionalControls.freezeAfterLosses !== null}
                  />
                )}
                {emotionalControls.freezeAfterLosses !== null && (
                  <Text
                    style={[styles.toggleLabel, { color: theme.textPrimary }]}
                  >
                    {" "}
                    losses in a row
                  </Text>
                )}
              </View>
              <Switch
                value={emotionalControls.freezeAfterLosses !== null}
                onValueChange={(on) =>
                  onEmotionalControlsChange({
                    ...emotionalControls,
                    freezeAfterLosses: on ? 3 : null,
                  })
                }
                trackColor={{ true: theme.electricBlue, false: theme.surface }}
                thumbColor={theme.textPrimary}
              />
            </View>

            {/* Cooldown after volatility spike */}
            <View style={styles.toggleRow}>
              <Text style={[styles.toggleLabel, { color: theme.textPrimary }]}>
                Cooldown after volatility spike
              </Text>
              <Switch
                value={emotionalControls.cooldownAfterVolatility}
                onValueChange={(on) =>
                  onEmotionalControlsChange({
                    ...emotionalControls,
                    cooldownAfterVolatility: on,
                  })
                }
                trackColor={{ true: theme.electricBlue, false: theme.surface }}
                thumbColor={theme.textPrimary}
              />
            </View>

            {/* Stand down after noon if losing */}
            <View style={styles.toggleRow}>
              <Text style={[styles.toggleLabel, { color: theme.textPrimary }]}>
                Stand down after noon if losing
              </Text>
              <Switch
                value={emotionalControls.standDownAfterNoonIfLosing}
                onValueChange={(on) =>
                  onEmotionalControlsChange({
                    ...emotionalControls,
                    standDownAfterNoonIfLosing: on,
                  })
                }
                trackColor={{ true: theme.electricBlue, false: theme.surface }}
                thumbColor={theme.textPrimary}
              />
            </View>
          </View>
        </View>
      </View>
    </ForgeSection>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 28,
    marginTop: 20,
  },
  section: {
    gap: 10,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  boundsHint: {
    fontSize: 12,
    marginRight: 5,
    textAlign: "right",
  },
  lossValueRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  lossValue: {
    fontSize: 16,
    fontWeight: "700",
  },
  lossUsd: {
    fontSize: 13,
  },
  textInput: {
    height: 44,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 15,
  },
  optionCards: {
    gap: 10,
  },
  toggleGroup: {
    gap: 16,
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 44,
  },
  toggleLabelGroup: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 6,
    flexWrap: "wrap",
  },
  toggleLabel: {
    fontSize: 14,
    flex: 1,
  },
  nInput: {
    width: 40,
    height: 36,
    borderWidth: 1,
    borderRadius: 6,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "600",
    flex: 0,
  },
});
