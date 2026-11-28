// Lin Family Stinky Tofu: a demo stall. The dishes are real Taiwanese street food; the
// prices and recipes are examples.
export const STALL = {
  id: "lin_family_stinky_tofu",
  name: "Lin Family Stinky Tofu",
  nameZh: "林家臭豆腐",
  pinyin: "Lín Jiā Chòu Dòufu",
  market: "Lantern Lane Night Market (demo)",
  stallNumber: 3,
  hours: "Tuesday to Sunday 17:30–00:00. Closed on Mondays.",
  payment: "Cash (NT$) only",
  notes: "Our brine is fermented from vegetables and soybeans, with no shrimp or meat. The smell is strong; the taste is milder. Fried tofu shares the fryer with nothing else. The mala broth is made with pork bones.",
  theme: { primary: "#365314", accent: "#4d7c0f" },
  dishes: [
    {
      id: "fried_stinky_tofu",
      name: "Fried stinky tofu",
      zh: "炸臭豆腐",
      py: "zhá chòu dòufu",
      price: 70,
      measure: ["份", "fèn"],
      ingredients: "Fermented tofu, fried; served with Taiwanese pickled cabbage (cabbage, carrot, garlic, chili, vinegar) and a sweet soy-garlic sauce",
      diet: "五辛素 wǔ xīn sù: no animal products, but the pickles and sauce contain garlic",
      allergens: "Soy",
      spicy: "mild chili in the pickles; can be left out",
      options: [
        {
          id: "spice", label: "Spice", position: "after", default: "normal",
          choices: [
            { id: "normal", label: "Normal", zh: "正常辣", py: "zhèngcháng là" },
            { id: "no_spice", label: "Not spicy", zh: "不要辣", py: "bú yào là" },
            { id: "extra_spice", label: "Extra spicy", zh: "加辣", py: "jiā là" },
          ],
        },
        {
          id: "pickles", label: "Pickled cabbage", position: "after", default: "with",
          choices: [
            { id: "with", label: "With pickles", zh: "要泡菜", py: "yào pàocài" },
            { id: "without", label: "No pickles", zh: "不要泡菜", py: "bú yào pàocài" },
          ],
        },
      ],
    },
    {
      id: "mala_stinky_tofu",
      name: "Mala stinky tofu hot pot",
      zh: "麻辣臭豆腐",
      py: "málà chòu dòufu",
      price: 90,
      measure: ["份", "fèn"],
      ingredients: "Stinky tofu stewed in a numbing-spicy broth (pork bone stock, chili, Sichuan pepper), with duck blood cubes, enoki and pickled mustard greens",
      diet: "葷 hūn: pork stock and duck blood",
      allergens: "Soy",
      spicy: "hot and numbing",
      options: [
        {
          id: "duck_blood", label: "Duck blood", position: "after", default: "with",
          choices: [
            { id: "with", label: "With duck blood", zh: "要鴨血", py: "yào yāxiě" },
            { id: "without", label: "No duck blood", zh: "不要鴨血", py: "bú yào yāxiě" },
          ],
        },
      ],
    },
  ],
};
