import steps from "@/content/steps.json";
import { StepTutorial } from "@/components/StepTutorial";
import { StepContent } from "@/components/types";

export default function StepsPage() {
  return <StepTutorial steps={steps as StepContent[]} />;
}
