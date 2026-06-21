import {
  BookOpen,
  CheckSquare,
  CircleHelp,
  Home,
  ListChecks,
  MapPinned,
  MessageCircleHeart,
  Orbit,
  TriangleAlert,
  Waves
} from "lucide-react";

export const navItems = [
  { href: "/", label: "سەرەتا", icon: Home },
  { href: "/steps", label: "هەنگاوەکان", icon: BookOpen },
  { href: "/visual", label: "بینراو", icon: Orbit },
  { href: "/tawaf", label: "تەواف", icon: Waves },
  { href: "/sai", label: "سەعی", icon: MapPinned },
  { href: "/duas", label: "دوعاکان", icon: MessageCircleHeart },
  { href: "/mistakes", label: "هەڵەکان", icon: TriangleAlert },
  { href: "/checklist", label: "چێکلیست", icon: CheckSquare },
  { href: "/faq", label: "پرسیارەکان", icon: CircleHelp }
];

export const mainCards = [
  { href: "/checklist", title: "پێش گەشت", description: "پێداویستی و ئامادەکاری گرنگ." },
  { href: "/steps?step=2", title: "ئیحڕام", description: "چۆنیەتی ئیحڕام و نیەت." },
  { href: "/steps?step=3", title: "میقات", description: "کاتی نیەت و دەستپێکردن." },
  { href: "/tawaf", title: "تەواف", description: "حەوت خول بە چێکلیستی هەژمار." },
  { href: "/sai", title: "سەعی", description: "سەفا و مەروا بە شێوەی سادە." },
  { href: "/steps?step=12", title: "حەلق یان تەقصیر", description: "کۆتایی عەمرە بە ڕێنمایی." },
  { href: "/duas", title: "دوعا و ڕێنمایی", description: "گەڕان و فلتەری دوعاکان." },
  { href: "/mistakes", title: "هەڵە باوەکان", description: "هۆشیاری بۆ شوێنە قەرەباڵغەکان." }
];

export const bottomNavItems = navItems.filter((item) =>
  ["/", "/steps", "/visual", "/duas", "/checklist"].includes(item.href)
);

export const guideLinks = [
  { href: "/steps", label: "فێرکاری هەنگاو بە هەنگاو", icon: BookOpen },
  { href: "/tawaf", label: "هەژماری تەواف", icon: Waves },
  { href: "/sai", label: "هەژماری سەعی", icon: MapPinned },
  { href: "/checklist", label: "چێکلیستی گەشت", icon: ListChecks }
];
