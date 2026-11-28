// Ah-Ming Pepper Buns: a demo stall. The dishes are real Taiwanese street food; the
// prices and recipes are examples.
export const STALL = {
  id: "ah_ming_pepper_buns",
  name: "Ah-Ming Pepper Buns",
  nameZh: "阿明胡椒餅",
  pinyin: "Ā Míng Hújiāo Bǐng",
  market: "Lantern Lane Night Market (demo)",
  stallNumber: 1,
  hours: "Every day 17:00–23:30, or until the buns sell out",
  payment: "Cash (NT$) or EasyCard",
  notes: "Buns are baked on the inside wall of a clay tandoor-style oven. They come out very hot: wait a minute before biting. Shared oven and work surface for meat and vegetarian buns.",
  theme: { primary: "#9a3412", accent: "#c2410c" },
  dishes: [
    {
      id: "pepper_bun",
      name: "Pepper bun (pork)",
      zh: "胡椒餅",
      py: "hújiāo bǐng",
      price: 60,
      measure: ["個", "ge"],
      ingredients: "Wheat dough, pork, scallion, black pepper, soy sauce, sesame seeds",
      diet: "葷 hūn: contains pork",
      allergens: "Wheat (gluten), soy, sesame",
    },
    {
      id: "veg_pepper_bun",
      name: "Vegetarian pepper bun",
      zh: "素胡椒餅",
      py: "sù hújiāo bǐng",
      price: 60,
      measure: ["個", "ge"],
      ingredients: "Wheat dough, cabbage, shiitake, dried tofu, scallion, black pepper, sesame seeds",
      diet: "五辛素 wǔ xīn sù: vegetarian, no egg or dairy, but contains scallion",
      allergens: "Wheat (gluten), soy, sesame",
    },
    {
      id: "soy_milk",
      name: "Soy milk",
      zh: "豆漿",
      py: "dòujiāng",
      price: 30,
      measure: ["杯", "bēi"],
      ingredients: "Soybeans, water, cane sugar (unless unsweetened)",
      diet: "全素 quán sù: vegan",
      allergens: "Soy",
      options: [
        {
          id: "temperature", label: "Temperature", position: "before", default: "cold",
          choices: [
            { id: "cold", label: "Cold", zh: "冰的", py: "bīng de" },
            { id: "hot", label: "Hot", zh: "熱的", py: "rè de" },
          ],
        },
        {
          id: "sugar", label: "Sugar", position: "before", default: "sweet",
          choices: [
            { id: "sweet", label: "Sweetened", zh: "有糖", py: "yǒu táng" },
            { id: "unsweetened", label: "Unsweetened", zh: "無糖", py: "wú táng" },
          ],
        },
      ],
    },
  ],
};
