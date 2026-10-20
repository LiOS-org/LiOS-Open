import type { UI } from "./modules/JS/ui";
import type { components } from "./modules/JS/ui/extensions/components";
import type { overlays } from "./modules/JS/ui/extensions/overlays";
import type { effects } from "./modules/JS/ui/extensions/effects";

export interface LiosOpen {
    ui: typeof UI;
    uiExtensions: {
        components: typeof components;
        overlays: typeof overlays;
        effects: typeof effects;
    };
    loader: any;
}

export const liosOpen: LiosOpen;