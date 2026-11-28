// Action definitions shared by every stall site. A stall's site-actions.js registers all
// three on its own page; its bridge/bridge-actions.js shares the two reads with other
// agent sites, which run them in a hidden frame on the stall's origin.

/**
 * The JSON Schema of an order: dishes from this menu, with quantities and options.
 *
 * @param {object} stall The stall's data.
 * @return {object} The schema.
 */
function itemsSchema(stall) {
  const optionKeys = {};
  for (const dish of stall.dishes) {
    for (const group of dish.options || []) {
      optionKeys[group.id] = optionKeys[group.id] || new Set();
      for (const c of group.choices) {
        optionKeys[group.id].add(c.id);
      }
    }
  }
  const optionProps = {};
  for (const [key, ids] of Object.entries(optionKeys)) {
    optionProps[key] = { type: "string", enum: [...ids], description: `Choice id for ${key}, from the dish's options in the menu.` };
  }
  return {
    type: "array",
    minItems: 1,
    maxItems: stall.dishes.length,
    description: "One line per dish.",
    items: {
      type: "object",
      additionalProperties: false,
      required: ["dishId", "quantity"],
      properties: {
        dishId: { type: "string", enum: stall.dishes.map((d) => d.id), description: "Dish id from get_stall_menu." },
        quantity: { type: "integer", minimum: 1, maximum: 10 },
        options: {
          type: "object",
          additionalProperties: false,
          properties: optionProps,
          description: "Only options the dish lists. Leave out any the visitor did not mention.",
        },
      },
    },
  };
}

export class StallActions {
  /**
   * The read of the menu and the stall's facts.
   *
   * @param {object} source An object with menu().
   * @param {object} share Extra fields for the bridge, such as availability.
   * @return {object} The action definition.
   */
  static menuAction(source, share = {}) {
    return {
      name: "get_stall_menu",
      description: "Read this stall's menu: dish ids, English and Chinese names with pinyin, prices in NT$, ingredients, diet labels (Taiwan's vegan, lacto-ovo and five-pungent labels), allergens, spice level and order options, plus the stall's hours, payment and notes. Changes nothing. Call it before answering about food, prices, diets or allergens.",
      effect: "read",
      ...share,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => source.menu(),
    };
  }

  /**
   * The read that builds the sentence a visitor shows or says to the vendor.
   *
   * @param {object} source An object with orderPhrase(items).
   * @param {object} stall The stall's data.
   * @param {object} share Extra fields for the bridge.
   * @return {object} The action definition.
   */
  static phraseAction(source, stall, share = {}) {
    return {
      name: "build_order_phrase",
      description: "Build the exact sentence to order these dishes from the vendor, in Traditional Chinese with pinyin and English, with the total in NT$. The stall's code writes the Chinese, so quote its zh and pinyin fields exactly and never write Chinese yourself. Changes nothing; it does not place an order. Returns ok false with a reason for a dish or option the menu does not have.",
      effect: "read",
      ...share,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["items"],
        properties: { items: itemsSchema(stall) },
      },
      execute: (args) => source.orderPhrase(args.items),
    };
  }

  /**
   * The page-only write that shows the sentence in large type for the vendor.
   *
   * @param {object} page The StallPage.
   * @param {object} stall The stall's data.
   * @return {object} The action definition.
   */
  static showCardAction(page, stall) {
    return {
      name: "show_order_card",
      description: "Show the order sentence in large type on this page, so the visitor can turn the screen to the vendor. Call it when the visitor wants to order or asks how to say it. Same input as build_order_phrase. It only changes what the page shows; the visitor can close the card. No order is sent and nothing is paid.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["items"],
        properties: { items: itemsSchema(stall) },
      },
      execute: (args) => page.showOrderCard(args.items),
    };
  }
}
