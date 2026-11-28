// Draws Lin Family Stinky Tofu's page. site-actions.js reads the same page object.
import { STALL } from "./stall-data.js";
import { StallPage } from "../common/stall-page.js";

export const page = StallPage.mount(STALL);
