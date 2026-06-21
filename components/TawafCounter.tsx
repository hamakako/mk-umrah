import { RoundChecklist } from "@/components/RoundChecklist";

export function TawafCounter() {
  return (
    <RoundChecklist
      storageKey="mk-tawaf-rounds"
      count={7}
      title="چێکلیستی تەواف"
      completeText="ئەم خولە تەواوە"
      labels={[
        "خولی یەکەم",
        "خولی دووەم",
        "خولی سێیەم",
        "خولی چوارەم",
        "خولی پێنجەم",
        "خولی شەشەم",
        "خولی حەوتەم"
      ]}
    />
  );
}
