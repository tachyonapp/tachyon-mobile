import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import {
  DividendPreference,
  SectorFilter,
  ShortInterestSignal,
} from "@/generated/graphql";
import { formatEnumLabel } from "@/utils/format-enum-label";
import { formatList } from "@/utils/format-list";
import React from "react";
import { StyleSheet, View } from "react-native";
import { EditableGroup } from "./components/EditableGroup";
import { Row } from "./components/Row";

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

interface SectorsSummaryProps {
  sectors: SectorFilter[];
  subSectors: string[];
  customWatchlist: string[];
  exclusionList: string[];
  dividendPreference: DividendPreference | null;
  shortInterestSignal: ShortInterestSignal | null;
}

export const SectorsSummary = ({
  sectors,
  subSectors,
  customWatchlist,
  exclusionList,
  dividendPreference,
  shortInterestSignal,
}: SectorsSummaryProps) => {
  const sectorLabels = sectors.map(
    (s) => SECTOR_LABELS[s] ?? formatEnumLabel(s),
  );

  return (
    <ForgeSection
      title="Universe"
      subtitle="What your agent is allowed to trade"
    >
      <View style={styles.section}>
        <EditableGroup
          label="All Sectors & Subsectors"
          route="/(agent-forge)/step-4-sectors"
        >
          <Row
            label="Sectors"
            value={formatList(sectorLabels, "None selected")}
          />
          <Row
            label="Sub-sectors"
            value={formatList(
              subSectors,
              "All sub-sectors within selected sectors",
            )}
          />
          <Row
            label="Custom watchlist"
            value={formatList(
              customWatchlist,
              "None — scans full sector universe",
            )}
          />
          <Row
            label="Exclusion list"
            value={formatList(exclusionList, "None")}
          />
          <Row
            label="Dividend preference"
            value={
              dividendPreference
                ? formatEnumLabel(dividendPreference)
                : "No preference"
            }
          />
          <Row
            label="Short interest signal"
            value={
              shortInterestSignal
                ? formatEnumLabel(shortInterestSignal)
                : "Ignored"
            }
          />
        </EditableGroup>
      </View>
    </ForgeSection>
  );
};

const styles = StyleSheet.create({
  section: {
    gap: 14,
  },
});
