// Renders one stall's page and holds its page operations. The page's own buttons and
// the assistant (site-actions.js) call the same methods on StallPage.page.
import { StallCore } from "./stall-core.js";

export class StallPage {
  /** The page object, set by StallPage.mount(). */
  static page = null;

  /**
   * @param {object} stall The stall's data.
   */
  constructor(stall) {
    this.core = new StallCore(stall);
    this.stall = stall;
    this.picks = new Map(); // dishId -> {quantity, options}
  }

  /**
   * Create the page object and draw the page.
   *
   * @param {object} stall The stall's data.
   * @return {StallPage} The page object.
   */
  static mount(stall) {
    StallPage.page = new StallPage(stall);
    if (typeof document !== "undefined") {
      StallPage.page.render();
    }
    return StallPage.page;
  }

  /** @return {object} The menu and facts. */
  getMenu() {
    return this.core.menu();
  }

  /**
   * Build the order sentence without showing it.
   *
   * @param {Array} items The dishes, quantities and options.
   * @return {object} The phrase, or a refusal.
   */
  orderPhrase(items) {
    return this.core.orderPhrase(items);
  }

  /**
   * Build the order sentence and show it in large type on the page, for the vendor.
   *
   * @param {Array} items The dishes, quantities and options.
   * @return {object} The phrase shown, or a refusal with nothing changed.
   */
  showOrderCard(items) {
    const phrase = this.core.orderPhrase(items);
    if (!phrase.ok) {
      return phrase;
    }
    const card = document.querySelector("#order-card");
    card.querySelector(".zh").textContent = phrase.zh;
    card.querySelector(".py").textContent = phrase.pinyin;
    card.querySelector(".en").textContent = `${phrase.english} Total NT$${phrase.totalNTD}.`;
    card.hidden = false;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    return { ...phrase, shownOnPage: true };
  }

  /** Hide the vendor card. */
  hideOrderCard() {
    document.querySelector("#order-card").hidden = true;
  }

  /** Draw the stall's header, menu and order picker. */
  render() {
    const s = this.stall;
    document.documentElement.style.setProperty("--stall", s.theme.primary);
    document.documentElement.style.setProperty("--stall-accent", s.theme.accent);
    document.querySelector("#stall-name").textContent = s.name;
    document.querySelector("#stall-zh").textContent = `${s.nameZh} · ${s.pinyin}`;
    document.querySelector("#stall-meta").textContent = `Stall ${s.stallNumber} · ${s.market} · ${s.hours} · ${s.payment}`;
    document.querySelector("#stall-notes").textContent = s.notes;
    const list = document.querySelector("#menu-items");
    list.replaceChildren();
    for (const dish of s.dishes) {
      list.append(this.dishCard(dish));
    }
    document.querySelector("#show-card").addEventListener("click", () => {
      const items = [...this.picks.entries()].map(([dishId, p]) => ({ dishId, quantity: p.quantity, options: p.options }));
      const result = this.showOrderCard(items);
      document.querySelector("#pick-status").textContent = result.ok ? "" : result.reason;
    });
    document.querySelector("#hide-card").addEventListener("click", () => this.hideOrderCard());
  }

  /**
   * One dish on the menu, with its own quantity and option pickers.
   *
   * @param {object} dish The dish.
   * @return {HTMLElement} The card.
   */
  dishCard(dish) {
    const card = document.createElement("article");
    card.className = "dish";
    const title = document.createElement("h3");
    title.innerHTML = "";
    title.append(document.createTextNode(dish.name));
    const zh = document.createElement("span");
    zh.className = "dish-zh";
    zh.lang = "zh-Hant-TW";
    zh.textContent = ` ${dish.zh}`;
    title.append(zh);
    const py = document.createElement("p");
    py.className = "dish-py";
    py.textContent = dish.py;
    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `NT$${dish.price} / ${dish.measure[0]}`;
    const info = document.createElement("dl");
    for (const [label, value] of [["Ingredients", dish.ingredients], ["Diet", dish.diet], ["Allergens", dish.allergens], ["Spicy", dish.spicy || "no"]]) {
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      info.append(dt, dd);
    }
    const picker = document.createElement("div");
    picker.className = "picker";
    const qty = document.createElement("select");
    qty.setAttribute("aria-label", `How many ${dish.name}`);
    for (let n = 0; n <= 5; n += 1) {
      qty.append(new Option(n === 0 ? "None" : `${n}`, `${n}`));
    }
    const options = {};
    const update = () => {
      const n = Number(qty.value);
      if (n === 0) {
        this.picks.delete(dish.id);
      } else {
        this.picks.set(dish.id, { quantity: n, options: { ...options } });
      }
    };
    qty.addEventListener("change", update);
    picker.append(qty);
    for (const group of dish.options || []) {
      const select = document.createElement("select");
      select.setAttribute("aria-label", `${group.label} for ${dish.name}`);
      for (const c of group.choices) {
        select.append(new Option(`${c.label} · ${c.zh}`, c.id, c.id === group.default, c.id === group.default));
      }
      options[group.id] = group.default;
      select.addEventListener("change", () => {
        options[group.id] = select.value;
        update();
      });
      picker.append(select);
    }
    card.append(title, py, price, info, picker);
    return card;
  }
}
