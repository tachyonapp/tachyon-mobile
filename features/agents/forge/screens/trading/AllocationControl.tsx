import { Colors } from "@/constants/theme";
import { ForgeOptionCard } from "@/features/agents/forge/components/ForgeOptionCard";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface AllocationControlProps {
  value: number;
  onChange: (v: number) => void;
  existingTotal: number;
  userCashBalance: number;
}

const PRESETS = [500, 1000, 2500, 5000, 10000];

function formatUsd(amount: number): string {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function AllocationControl({
  value,
  onChange,
  existingTotal,
  userCashBalance,
}: AllocationControlProps) {
  const theme = Colors[useColorScheme()];
  const [customMode, setCustomMode] = useState(!PRESETS.includes(value));
  const [rawDigits, setRawDigits] = useState(value > 0 ? String(value) : "");

  const availableBalance = Math.max(0, userCashBalance - existingTotal);

  function handleAmountChange(text: string) {
    const digits = text.replace(/[^0-9]/g, "");
    setRawDigits(digits);
    const parsed = parseInt(digits, 10);
    if (!isNaN(parsed) && parsed > 0) {
      onChange(parsed);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.presets}>
        {PRESETS.map((preset) => (
          <ForgeOptionCard
            key={preset}
            label={formatUsd(preset)}
            description={
              userCashBalance > 0
                ? `${Math.round((preset / userCashBalance) * 100)}% of your balance`
                : ""
            }
            selected={!customMode && value === preset}
            onSelect={() => {
              setCustomMode(false);
              onChange(preset);
            }}
            disabled={userCashBalance > 0 && preset > availableBalance}
            disabledReason={`Exceeds available balance of ${formatUsd(availableBalance)}`}
          />
        ))}
        <ForgeOptionCard
          label="Custom"
          description="Enter a specific dollar amount"
          selected={customMode}
          onSelect={() => {
            setCustomMode(true);
            setRawDigits(value > 0 ? String(value) : "");
          }}
        />
      </View>

      {customMode && (
        <View style={styles.customInputRow}>
          <Text style={[styles.currencySymbol, { color: theme.textPrimary }]}>
            $
          </Text>
          <TextInput
            style={[
              styles.customInput,
              {
                borderColor: theme.electricBlue,
                color: theme.textPrimary,
                backgroundColor: theme.inputBackground,
              },
            ]}
            value={rawDigits ? Number(rawDigits).toLocaleString("en-US") : ""}
            onChangeText={handleAmountChange}
            placeholder="e.g. 3,000"
            placeholderTextColor={theme.textDisabled}
            keyboardType="number-pad"
            returnKeyType="done"
            autoFocus
          />
        </View>
      )}

      {userCashBalance === 0 && (
        <Text style={[styles.fundingPrompt, { color: theme.warning }]}>
          Fund your account to activate this agent!
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, marginTop: 15 },
  presets: { gap: 8 },
  customInputRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  currencySymbol: { fontSize: 20, fontWeight: "600" },
  customInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 20,
    fontWeight: "600",
  },
  fundingPrompt: { fontSize: 14, textAlign: "center" },
});
