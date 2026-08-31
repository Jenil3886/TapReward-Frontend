import type { StampHistoryItem } from "../../types/customer";

export const stampHistory: StampHistoryItem[] = [
  {
    id: "1",
    shop: "Tea House",
    activity: "Earned 1 Stamp",
    date: "Today, 2:45 PM",
    points: "+1 Stamp",
  },

  {
    id: "2",
    shop: "The Baker's Den",
    activity: "Earned Points",
    date: "Yesterday, 9:15 AM",
    points: "+15 pts",
  },

  {
    id: "3",
    shop: "The Baker's Den",
    activity: "Reward Claimed",
    date: "Oct 12, 2023",
    points: "Redeemed",
  },

  {
    id: "4",
    shop: "Tea House",
    activity: "Earned 2 Stamps",
    date: "Oct 05, 2023",
    points: "+2 Stamps",
  },
];
