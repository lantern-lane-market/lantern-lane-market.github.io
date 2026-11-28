# Lantern Lane stalls

Food-stall agent sites for **Lantern Lane**, an agentic Taiwanese night market built on the
[Open Agentic Web](https://github.com/cognizant-ai-labs/agentic-web). The market guide is a separate site on another
origin: https://jottuyhoa2-beep.github.io/night-market-agents/ ([source](https://github.com/jottuyhoa2-beep/night-market-agents)).

| Stall | Page | Network URL |
| --- | --- | --- |
| Ah-Ming Pepper Buns 阿明胡椒餅 | https://lantern-lane-market.github.io/pepper-bun/ | `https://lantern-lane-market.github.io/pepper-bun/ah_ming_pepper_buns` |
| Lin Family Stinky Tofu 林家臭豆腐 | https://lantern-lane-market.github.io/stinky-tofu/ | `https://lantern-lane-market.github.io/stinky-tofu/lin_family_stinky_tofu` |
| Pearl Corner 珍珠角落 | https://lantern-lane-market.github.io/pearl-corner/ | `https://lantern-lane-market.github.io/pearl-corner/pearl_corner_tea` |

Each stall shares two reads with **every** agentic site through its action bridge:

- `get_stall_menu`: dishes, NT$ prices, ingredients, allergens and Taiwan's vegetarian labels (全素, 蛋奶素, 五辛素).
- `build_order_phrase`: the order in Traditional Chinese with pinyin and the total, written by the stall's code
  (`common/stall-core.js`), never by a model.

On its own page a stall also has `show_order_card`, which shows that sentence in large type for the vendor.

To call a stall from your site, add its network URL to an agent's `tools`, `https://lantern-lane-market.github.io` to
`allowed_peers`, and a `link_labels` entry.

## Add a stall

1. Copy `pearl-corner/` to a new folder and edit `stall-data.js` (names, dishes, prices, diet labels, allergens,
   order options with Chinese and pinyin).
2. Rename the `.hocon` and update `agent-manifest.json` and `links.json` with the new network name.
3. Build: `node SKILL_DIR/scripts/build_network.mjs <network>.hocon --manifest agent-manifest.json`
   (`SKILL_DIR` is `skills/agentify-website` in the agentic-web repository).

Lantern Lane is made up. The dishes are real Taiwanese street food; prices and recipes are examples.
Apache 2.0. Each `runtime/` folder is the agentify-website copy of the nsdeploy browser runtime (Apache 2.0).
