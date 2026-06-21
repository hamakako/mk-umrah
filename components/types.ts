export type StepContent = {
  id: number;
  title: string;
  explanation: string;
  say: string;
  notes: string[];
  mistakes: string[];
};

export type DuaContent = {
  id: string;
  category: string;
  title: string;
  arabic: string;
  kurdish: string;
  transliteration: string;
};

export type FAQContent = {
  question: string;
  answer: string;
};

export type ChecklistContent = {
  id: string;
  label: string;
};

export type MistakeContent = {
  title: string;
  description: string;
};
