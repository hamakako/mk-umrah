import { RoundChecklist } from "@/components/RoundChecklist";

export function SaiCounter() {
  return (
    <RoundChecklist
      storageKey="mk-sai-trips"
      count={7}
      title="چێکلیستی سەعی"
      completeText="ئەم جارە تەواوە"
      labels={[
        "سەفا بۆ مەروا",
        "مەروا بۆ سەفا",
        "سەفا بۆ مەروا",
        "مەروا بۆ سەفا",
        "سەفا بۆ مەروا",
        "مەروا بۆ سەفا",
        "سەفا بۆ مەروا"
      ]}
    />
  );
}
