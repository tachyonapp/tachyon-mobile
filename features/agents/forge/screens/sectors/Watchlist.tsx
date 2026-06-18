import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { TickerTagInput } from "@/features/agents/forge/components/TickerTagInput";

interface WatchlistProps {
  combatComplete: boolean;
  customWatchlist: string[];
  exclusionList: string[];
  setCustomWatchlist: (tickers: string[]) => void;
}

export const Watchlist = ({
  combatComplete,
  customWatchlist,
  exclusionList,
  setCustomWatchlist,
}: WatchlistProps) => {
  return (
    <ForgeSection
      title="Custom Watchlist"
      subtitle="Specific stocks your agent should focus on within its selected sectors."
      locked={!combatComplete}
      lockedMessage="Complete your Trading Profile first."
    >
      <TickerTagInput
        label="Watchlist"
        value={customWatchlist}
        onChange={setCustomWatchlist}
        overlappingTickers={exclusionList}
      />
    </ForgeSection>
  );
};
