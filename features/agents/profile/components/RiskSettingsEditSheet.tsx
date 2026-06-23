import { Colors } from "@/constants/theme";
import {
  PositionSizingMethod,
  RecoveryMode,
  UpdateAgentRiskSettingsDocument,
  type BotQuery,
} from "@/generated/graphql";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useMutation } from "@apollo/client/react";
import React, { useEffect, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Agent = NonNullable<BotQuery["bot"]>;

type MinRrRatio = 1.5 | 2.0 | 2.5 | 3.0;

export type RiskSettingsField =
  | "positionSizingMethod"
  | "minRrRatio"
  | "recoveryMode";

const POSITION_SIZING_OPTIONS: {
  value: PositionSizingMethod;
  label: string;
}[] = [
  { value: PositionSizingMethod.FIXED_PCT, label: "Fixed %" },
  {
    value: PositionSizingMethod.VOLATILITY_ADJUSTED,
    label: "Volatility-Adjusted",
  },
  {
    value: PositionSizingMethod.CONVICTION_SCALED,
    label: "Conviction-Scaled",
  },
];

// TODO: 1.5/2.0/2.5/3.0 is duplicated across this file, SizingRisk.tsx,
// tachyon-api's bot.mutations.ts, and tachyon-db's chk_min_rr_ratio CHECK constraint.
// Single source of truth should be a value-level export from tachyon-queue-types
// (which already owns FrameDefaults.minRrRatio's 1.5|2.0|2.5|3.0 union type) — import
// it here instead of re-declaring the literal array.
const MIN_RR_RATIO_OPTIONS: MinRrRatio[] = [1.5, 2.0, 2.5, 3.0];

const RECOVERY_MODE_OPTIONS: { value: RecoveryMode; label: string }[] = [
  { value: RecoveryMode.NORMAL, label: "Normal" },
  { value: RecoveryMode.MORE_CONSERVATIVE_2D, label: "More Conservative 2D" },
  { value: RecoveryMode.STAND_DOWN_1W, label: "Stand Down 1W" },
];

const FIELD_TITLES: Record<RiskSettingsField, string> = {
  positionSizingMethod: "Edit Position Sizing Method",
  minRrRatio: "Edit Min R/R Ratio",
  recoveryMode: "Edit Recovery Mode",
};

interface Props {
  agent: Agent;
  field: RiskSettingsField;
  visible: boolean;
  onDismiss: () => void;
}

export function RiskSettingsEditSheet({
  agent,
  field,
  visible,
  onDismiss,
}: Props) {
  const theme = Colors[useColorScheme()];

  // All 3 fields are required by the mutation input — local state tracks all 3 so
  // editing one field still submits the other two unchanged.
  const [positionSizingMethod, setPositionSizingMethod] = useState(
    agent.positionSizingMethod ?? PositionSizingMethod.FIXED_PCT,
  );
  const [minRrRatio, setMinRrRatio] = useState<MinRrRatio>(
    (agent.minRrRatio as MinRrRatio | null) ?? 1.5,
  );
  const [recoveryMode, setRecoveryMode] = useState(
    agent.recoveryMode ?? RecoveryMode.NORMAL,
  );
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setPositionSizingMethod(
        agent.positionSizingMethod ?? PositionSizingMethod.FIXED_PCT,
      );
      setMinRrRatio((agent.minRrRatio as MinRrRatio | null) ?? 1.5);
      setRecoveryMode(agent.recoveryMode ?? RecoveryMode.NORMAL);
    }
  }, [visible, agent]);

  const [updateAgentRiskSettings] = useMutation(
    UpdateAgentRiskSettingsDocument,
  );

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);

    try {
      await updateAgentRiskSettings({
        variables: {
          id: agent.id!,
          input: { positionSizingMethod, minRrRatio, recoveryMode },
        },
        update: (cache) => {
          cache.evict({
            id: cache.identify({ __typename: "Bot", id: agent.id }),
          });
        },
      });
      onDismiss();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onDismiss}
    >
      <Pressable style={styles.overlay} onPress={onDismiss}>
        <Pressable style={[styles.sheet, { backgroundColor: theme.surface }]}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            {FIELD_TITLES[field]}
          </Text>

          <View style={styles.content}>
            {field === "positionSizingMethod" && (
              <View style={styles.segmentedControl}>
                {POSITION_SIZING_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt.value}
                    style={[
                      styles.segment,
                      {
                        borderColor: theme.inputBorder,
                        backgroundColor:
                          positionSizingMethod === opt.value
                            ? theme.electricBlue
                            : theme.background,
                      },
                    ]}
                    onPress={() => setPositionSizingMethod(opt.value)}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        {
                          color:
                            positionSizingMethod === opt.value
                              ? "#FFFFFF"
                              : theme.textSecondary,
                        },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {field === "minRrRatio" && (
              <View style={styles.segmentedControl}>
                {MIN_RR_RATIO_OPTIONS.map((value) => (
                  <TouchableOpacity
                    key={value}
                    style={[
                      styles.segment,
                      {
                        borderColor: theme.inputBorder,
                        backgroundColor:
                          minRrRatio === value
                            ? theme.electricBlue
                            : theme.background,
                      },
                    ]}
                    onPress={() => setMinRrRatio(value)}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        {
                          color:
                            minRrRatio === value
                              ? "#FFFFFF"
                              : theme.textSecondary,
                        },
                      ]}
                    >
                      {value.toFixed(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {field === "recoveryMode" && (
              <View style={styles.segmentedControl}>
                {RECOVERY_MODE_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt.value}
                    style={[
                      styles.segment,
                      {
                        borderColor: theme.inputBorder,
                        backgroundColor:
                          recoveryMode === opt.value
                            ? theme.electricBlue
                            : theme.background,
                      },
                    ]}
                    onPress={() => setRecoveryMode(opt.value)}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        {
                          color:
                            recoveryMode === opt.value
                              ? "#FFFFFF"
                              : theme.textSecondary,
                        },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.cancelBtn, { borderColor: theme.inputBorder }]}
              onPress={onDismiss}
            >
              <Text style={[styles.cancelText, { color: theme.textSecondary }]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.saveBtn, { backgroundColor: theme.electricBlue }]}
              onPress={handleSave}
              disabled={isSaving}
            >
              <Text style={[styles.saveText, { color: "#FFFFFF" }]}>
                {isSaving ? "Saving…" : "Save"}
              </Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 24,
    gap: 16,
    maxHeight: "90%",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  content: {
    gap: 16,
    paddingBottom: 8,
  },
  segmentedControl: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  segment: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: "500",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  cancelBtn: {
    flex: 1,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    borderWidth: 1,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: "500",
  },
  saveBtn: {
    flex: 1,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  saveText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
