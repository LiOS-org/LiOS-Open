import type { nodeMethods } from "./ui/nodeMethods";

export interface ExtensionMetadata {
    name: string;
    version?: string;
    versionCode?: number;
    api?: {
        min: number;
        max: number;
    };
    capabilities?: {
        addsMethods?: boolean;
        overridesMethods?: boolean;
        addsProperties?: boolean;
        [key: string]: any;
    };
    [key: string]: any;
}

export interface Extension<TMethod extends (...args: any[]) => any = (...args: any[]) => any> {
    method: TMethod;
    initFunction?: (ctx?: any) => void;
    initOnce?: (...args: any[]) => any;
    metadata?: ExtensionMetadata;
    [key: string]: any;
}

export const metadata: {
    name: string;
    version: string;
    apiVersion: number;
    versionCode: number;
};

export class ui extends nodeMethods {
    extensions: Record<string, Extension>;
    initFunctions: ((ctx?: any) => void)[];

    constructor(selector?: string | HTMLElement | null);

    create(tagName: string, parent?: HTMLElement | string): this;

    extend<K extends string, E extends Extension<any>>(
        name: K,
        extension: E
    ): this & { [P in K]: E["method"] };

    static globalExtensions: Record<string, Extension>;
    static globalInitFunctions: ((ctx?: any) => void)[];

    static extend<K extends string, E extends Extension<any>>(
        name: K,
        extension: E
    ): this & { [P in K]: E["method"] };

    static nodeMethods: {
        newPortal: (parent: string, newChild: string) => any;
    };
    static styleEngine: {
        cloneStyle?: any;
        installCSS: (url: string) => void;
        connect: (node: any) => any;
        [key: string]: any;
    };
}

import type { OverlaysMethods } from "./ui/extensions/overlays";
import type { Components } from "./ui/extensions/components";
import type { Effects } from "./ui/extensions/effects";

export interface ui {
    overlays(): OverlaysMethods;
    components(): Components;
    effects(): Effects;
}

export { ui as UI };