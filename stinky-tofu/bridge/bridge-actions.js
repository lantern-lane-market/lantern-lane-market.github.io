// The reads Lin Family Stinky Tofu shares with other agent sites through its action bridge.
// They return only what the public menu page shows, so every site may call them.
import { STALL } from "../stall-data.js";
import { StallCore } from "../../common/stall-core.js";
import { StallActions } from "../../common/stall-actions.js";

const core = new StallCore(STALL);
const SHARE = { availability: "bridge", callerOrigins: ["*"] };

export function registerActions(actions) {
  actions.register(StallActions.menuAction(core, SHARE));
  actions.register(StallActions.phraseAction(core, STALL, SHARE));
}
