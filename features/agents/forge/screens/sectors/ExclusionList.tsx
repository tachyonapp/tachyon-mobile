import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { TickerTagInput } from "@/features/agents/forge/components/TickerTagInput";

interface ExclusionListProps {
  combatComplete: boolean;
  exclusionList: string[];
  customWatchlist: string[];
  setExclusionList: (tickers: string[]) => void;
}

export const ExclusionList = ({
  combatComplete,
  exclusionList,
  setExclusionList,
  customWatchlist,
}: ExclusionListProps) => {
  return (
    <ForgeSection
      title="Exclusion List"
      subtitle="Stocks your agent will never trade, regardless of signals."
      locked={!combatComplete}
      lockedMessage="Complete your Trading Profile first."
    >
      <TickerTagInput
        label="Exclusions"
        value={exclusionList}
        onChange={setExclusionList}
        overlappingTickers={customWatchlist}
      />
    </ForgeSection>
  );
};
