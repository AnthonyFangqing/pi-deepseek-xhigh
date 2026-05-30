/**
 * pi-deepseek-xhigh
 *
 * Automatically sets thinking level to xhigh when the DeepSeek V4 Pro
 * model is selected through the official "deepseek" provider.
 *
 * Install:
 *   pi install git:github.com/AnthonyFangqing/pi-deepseek-xhigh
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const TARGET_PROVIDER = "deepseek";
const TARGET_MODEL = "deepseek-v4-pro";
const TARGET_LEVEL = "xhigh" as const;

export default function (pi: ExtensionAPI) {
  pi.on("model_select", (event) => {
    if (
      event.model.provider === TARGET_PROVIDER &&
      event.model.id === TARGET_MODEL
    ) {
      pi.setThinkingLevel(TARGET_LEVEL);
    }
  });

  pi.on("session_start", (_event, ctx) => {
    if (
      ctx.model?.provider === TARGET_PROVIDER &&
      ctx.model?.id === TARGET_MODEL
    ) {
      pi.setThinkingLevel(TARGET_LEVEL);
    }
  });
}
