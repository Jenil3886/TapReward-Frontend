import type { CustomerCardData } from "../../types/customer";

export const loyaltyCards: CustomerCardData[] = [
  {
    id: "card-1",

    shopName: "Tea House",

    category: "Coffee & Tea",

    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn47-TMGT-rjFAQcIw1Fklk4ob1hkfdXR5BDRtD9jxFOv4q7epfAGxJbPJMa4KcVJA8SVqrF4PdfJ_T-cKrEc0-tfLA87wZ6c6bFKutZurPCjvE-u93SuIWNI1sRDcMbjsFHh07W0xGan6177HOBvUHXGGL0tDQ4DsvHm2r91U02tM-nLAEcRIAOeJrR4cfnCaXLU2A9eNEupG0ngwjDohVBMqo3A3I0N2CLHRPOBPP42kJHsQ__REMQ",

    type: "stamps",

    visitsCount: 4,

    targetVisits: 5,

    rewardText: "Free Tea",

    expiryDate: "31 Dec 2024",
  },

  {
    id: "card-2",

    shopName: "The Baker's Den",

    category: "Bakery",

    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcrXtJtSANZZ6riCGWVC6Ul5_2_LAQ6dmS1LfA5BKko7W0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM54a85fa0a793a3bb0535359e",

    type: "points",

    points: 125,

    targetPoints: 200,
  },
];
