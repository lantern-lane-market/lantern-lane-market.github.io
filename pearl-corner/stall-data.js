// Pearl Corner: a demo stall. The drinks are real Taiwanese drinks; the prices and
// recipes are examples.
const SUGAR = {
  id: "sugar", label: "Sugar", position: "before", default: "full",
  choices: [
    { id: "full", label: "Full sugar", zh: "正常糖", py: "zhèngcháng táng" },
    { id: "less", label: "Less sugar (70%)", zh: "少糖", py: "shǎo táng" },
    { id: "half", label: "Half sugar", zh: "半糖", py: "bàn táng" },
    { id: "light", label: "Light sugar (30%)", zh: "微糖", py: "wéi táng" },
    { id: "none", label: "No sugar", zh: "無糖", py: "wú táng" },
  ],
};
const ICE = {
  id: "ice", label: "Ice", position: "before", default: "regular",
  choices: [
    { id: "regular", label: "Regular ice", zh: "正常冰", py: "zhèngcháng bīng" },
    { id: "less", label: "Less ice", zh: "少冰", py: "shǎo bīng" },
    { id: "light", label: "Light ice", zh: "微冰", py: "wéi bīng" },
    { id: "none", label: "No ice", zh: "去冰", py: "qù bīng" },
    { id: "hot", label: "Hot", zh: "熱的", py: "rè de" },
  ],
};
export const STALL = {
  id: "pearl_corner_tea",
  name: "Pearl Corner",
  nameZh: "珍珠角落",
  pinyin: "Zhēnzhū Jiǎoluò",
  market: "Lantern Lane Night Market (demo)",
  stallNumber: 5,
  hours: "Every day 16:00–00:30",
  payment: "Cash (NT$), EasyCard or LINE Pay",
  notes: "Tapioca pearls are cooked fresh every two hours. Sugar levels follow the usual Taiwanese scale: full, less (about 70%), half, light (about 30%) and none. Winter melon tea is pre-sweetened, so its sugar cannot be changed.",
  theme: { primary: "#6b21a8", accent: "#7e22ce" },
  dishes: [
    {
      id: "pearl_milk_tea",
      name: "Pearl milk tea",
      zh: "珍珠奶茶",
      py: "zhēnzhū nǎichá",
      price: 55,
      measure: ["杯", "bēi"],
      ingredients: "Black tea, fresh milk, brown-sugar tapioca pearls, cane sugar",
      diet: "蛋奶素 dàn nǎi sù: contains dairy",
      allergens: "Milk",
      options: [SUGAR, ICE],
    },
    {
      id: "oat_pearl_tea",
      name: "Pearl oat milk tea",
      zh: "珍珠燕麥奶茶",
      py: "zhēnzhū yànmài nǎichá",
      price: 65,
      measure: ["杯", "bēi"],
      ingredients: "Black tea, oat milk, brown-sugar tapioca pearls, cane sugar",
      diet: "全素 quán sù: vegan",
      allergens: "Oats (may contain gluten)",
      options: [SUGAR, ICE],
    },
    {
      id: "winter_melon_tea",
      name: "Winter melon tea",
      zh: "冬瓜茶",
      py: "dōngguā chá",
      price: 35,
      measure: ["杯", "bēi"],
      ingredients: "Winter melon cooked down with brown sugar, water",
      diet: "全素 quán sù: vegan",
      allergens: "None of the major allergens",
      options: [ICE],
    },
  ],
};
