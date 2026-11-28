// Shared, data-only code for every stall site in this repository.
// It never touches the page, so the stall pages, their site actions and their action
// bridges (which run in a hidden frame with no page) can all import it.

/**
 * Menu reading and order-phrase building for one stall.
 *
 * The phrase a visitor shows the vendor is built here, by code, from the stall's own
 * Chinese names and pinyin. The model only chooses dishes and options from the menu; it
 * never writes Chinese itself, so the card the vendor reads cannot be garbled.
 */
export class StallCore {
  /** Chinese numerals 1 to 10, with pinyin. 2 uses 兩 before a measure word. */
  static NUMBERS = {
    1: ["一", "yī"], 2: ["兩", "liǎng"], 3: ["三", "sān"], 4: ["四", "sì"], 5: ["五", "wǔ"],
    6: ["六", "liù"], 7: ["七", "qī"], 8: ["八", "bā"], 9: ["九", "jiǔ"], 10: ["十", "shí"],
  };

  /**
   * @param {object} stall The stall's data from its stall-data.js.
   */
  constructor(stall) {
    this.stall = stall;
  }

  /**
   * The stall's public facts and menu, as plain JSON. Prices are in New Taiwan dollars.
   *
   * @return {object} The menu and facts.
   */
  menu() {
    return JSON.parse(JSON.stringify({
      stall: {
        id: this.stall.id,
        name: this.stall.name,
        nameZh: this.stall.nameZh,
        pinyin: this.stall.pinyin,
        market: this.stall.market,
        stallNumber: this.stall.stallNumber,
        hours: this.stall.hours,
        payment: this.stall.payment,
        notes: this.stall.notes,
        demo: "Demo stall in a made-up market. The dishes are real Taiwanese street food; prices and recipes are examples.",
      },
      vegetarianGuide: StallCore.VEG_GUIDE,
      dishes: this.stall.dishes.map((dish) => ({
        id: dish.id,
        name: dish.name,
        nameZh: dish.zh,
        pinyin: dish.py,
        priceNTD: dish.price,
        measure: `${dish.measure[0]} (${dish.measure[1]})`,
        ingredients: dish.ingredients,
        diet: dish.diet,
        allergens: dish.allergens,
        spicy: dish.spicy || "no",
        options: (dish.options || []).map((group) => ({
          group: group.id,
          label: group.label,
          choices: group.choices.map((c) => ({ id: c.id, label: c.label, zh: c.zh, pinyin: c.py })),
          default: group.default,
        })),
      })),
    }));
  }

  /** Taiwan's vegetarian labels, which travellers often mix up. */
  static VEG_GUIDE = {
    "全素 quán sù": "Vegan: no meat, fish, egg or dairy, and no 'five pungent' plants (garlic, onion, scallion, leek, chives).",
    "蛋奶素 dàn nǎi sù": "Lacto-ovo vegetarian: egg and dairy allowed, no five pungent plants.",
    "五辛素 wǔ xīn sù": "Vegetarian that may contain garlic, onion, scallion, leek or chives. Many Buddhist vegetarians avoid it.",
    "葷 hūn": "Contains meat or seafood.",
  };

  /**
   * Check an order and build the sentence to show or say to the vendor.
   *
   * @param {Array<{dishId: string, quantity: number, options?: object}>} items
   * @return {object} {ok: true, zh, pinyin, english, totalNTD, lines} or {ok: false, reason}.
   */
  orderPhrase(items) {
    if (!Array.isArray(items) || items.length === 0) {
      return { ok: false, reason: "Name at least one dish from the menu." };
    }
    const lines = [];
    let total = 0;
    for (const item of items) {
      const dish = this.stall.dishes.find((d) => d.id === item.dishId);
      if (!dish) {
        return { ok: false, reason: `There is no dish "${item.dishId}" on this menu. Read the menu first.` };
      }
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return { ok: false, reason: "Order 1 to 10 of each dish." };
      }
      const chosen = [];
      const wanted = item.options || {};
      for (const key of Object.keys(wanted)) {
        if (!(dish.options || []).some((g) => g.id === key)) {
          return { ok: false, reason: `${dish.name} has no "${key}" option.` };
        }
      }
      for (const group of dish.options || []) {
        const choiceId = wanted[group.id];
        if (choiceId === undefined) {
          continue;
        }
        const choice = group.choices.find((c) => c.id === choiceId);
        if (!choice) {
          return { ok: false, reason: `${dish.name} has no "${choiceId}" choice for ${group.label}.` };
        }
        if (choice.id !== group.default) {
          chosen.push({ group, choice });
        }
      }
      lines.push({ dish, quantity, chosen });
      total += dish.price * quantity;
    }
    const zhParts = [];
    const pyParts = [];
    const enParts = [];
    for (const { dish, quantity, chosen } of lines) {
      const [num, numPy] = StallCore.NUMBERS[quantity];
      const numberPy = quantity === 1 ? StallCore.yiTone(dish.measure[1]) : numPy;
      const before = chosen.filter((c) => c.group.position === "before");
      const after = chosen.filter((c) => c.group.position !== "before");
      let zh = `${num}${dish.measure[0]}${before.map((c) => c.choice.zh).join("")}${dish.zh}`;
      let py = `${numberPy} ${dish.measure[1]} ${before.map((c) => c.choice.py + " ").join("")}${dish.py}`;
      if (after.length) {
        zh += `，${after.map((c) => c.choice.zh).join("，")}`;
        py += `, ${after.map((c) => c.choice.py).join(", ")}`;
      }
      zhParts.push(zh);
      pyParts.push(py);
      const opts = chosen.map((c) => c.choice.label.toLowerCase());
      enParts.push(`${quantity} × ${dish.name}${opts.length ? ` (${opts.join(", ")})` : ""}`);
    }
    return {
      ok: true,
      zh: `你好！我要${zhParts.join("，還有")}。謝謝！`,
      pinyin: `Nǐ hǎo! Wǒ yào ${pyParts.join(", hái yǒu ")}. Xièxie!`,
      english: `Hello! I'd like ${enParts.join(", and ")}. Thank you!`,
      totalNTD: total,
      lines: enParts,
      note: "Built by the stall's own code from its menu. Show the Chinese line to the vendor.",
    };
  }

  /**
   * 一 is read yí before a fourth-tone syllable and yì before the others.
   *
   * @param {string} measurePinyin The measure word's pinyin, such as "bēi".
   * @return {string} "yí" or "yì".
   */
  static yiTone(measurePinyin) {
    return /[àèìòùǜ]/.test(measurePinyin) || measurePinyin === "ge" ? "yí" : "yì";
  }
}
