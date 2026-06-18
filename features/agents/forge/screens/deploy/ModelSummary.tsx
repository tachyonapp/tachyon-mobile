import { ForgeSection } from "@/features/agents/forge/components/ForgeSection";
import { BrainConfigInput, BrainType } from "@/generated/graphql";
import { capitalize } from "@/utils/capitalize";
import React from "react";
import { EditableGroup } from "./components/EditableGroup";
import { Row } from "./components/Row";

interface ModelSummaryProps {
  brain: BrainConfigInput;
}

export const ModelSummary = ({ brain }: ModelSummaryProps) => {
  const brainLabel =
    brain.brainType === BrainType.TachyonHosted
      ? "Tachyon AI"
      : brain.provider
        ? capitalize(brain.provider)
        : "BYOK";

  return (
    <ForgeSection title="AI Model" subtitle="Your chosen AI provider">
      <EditableGroup label="AI Brain" route="/(agent-forge)/step-7-model">
        <Row
          label="AI Provider"
          value={
            brain.brainType === BrainType.TachyonHosted
              ? brainLabel
              : `${brainLabel} · ${brain.modelId}`
          }
        />
      </EditableGroup>
    </ForgeSection>
  );
};
