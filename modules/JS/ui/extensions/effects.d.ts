import type { nodeMethods } from "../nodeMethods";
import type { Extension } from "../../ui";

export type FrostedGlassOptions = {
    blur?: string;
    saturation?: string;
    blendMode?: string;
    zIndex?: number;
    background?: string;
};

export type TextShadowOptions = {
    color?: string;
    offsetX?: string;
    offsetY?: string;
    blurRadius?: string;
    shadowColor?: string;
};

export type TextShadowMethods = nodeMethods & {
    noTextShadowBlur(): TextShadowMethods;
};
    
export type Effects = {
    frostedGlass(options?: FrostedGlassOptions): nodeMethods;
    textShadow(options?: TextShadowOptions): TextShadowMethods;
};

export const effects: Extension<() => Effects>;