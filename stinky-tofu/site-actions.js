// Registers Lin Family Stinky Tofu's operations with the agent runtime. Only the names in the
// manifest's "actions.agentTools" become website_<name> tools.
import { STALL } from "./stall-data.js";
import { page } from "./stall.js";
import { StallActions } from "../common/stall-actions.js";

export function registerActions(actions) {
  actions.register(StallActions.menuAction(page.core));
  actions.register(StallActions.phraseAction(page.core, STALL));
  actions.register(StallActions.showCardAction(page, STALL));
}
