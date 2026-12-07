import { View } from "./specialElements/view";
import type { ChildController } from "./styleEngine/styleEngine";

type ClassMethods = {
    add(...classNames: string[]): nodeMethods;
    remove(...classNames: string[]): nodeMethods;
};

type vDOM = {
    tagName: HTMLElement | string,
    children: nodeMethods[],
    parent: null | vDOM,
    text: string,
    style: any,
    identifier:string
};
type Portal = vDOM & {
    mountTarget: HTMLElement,
    element: HTMLElement,
    isPortal: boolean,
    isConnected: boolean
};
export class nodeMethods {
    extensions: Record<string, any>;
    initFunctions: ((...args: any[]) => any)[];
    constructor(getElement: () => HTMLElement, vDOM: object, styleEngine: any, context: object);
    
    get vDOM(): vDOM;
    get styleEngine(): object;
    text(value: string): this;
    child(tagName: string,timeout?:number): nodeMethods;
    child(tagName: "view"): View;
    svg(svgString: string): nodeMethods;
    parent(): nodeMethods;
    style(pseudoState?: string): ChildController;
    property(object: object): this;
    on(event: string, callback: (...args: any[]) => any): this;
    off(event: string, callback: (...args: any[]) => any): this;
    label(value: string): this;
    removeAllListeners(): this;
    remove(): nodeMethods;
    id(value: string): this;
    get class(): ClassMethods;
    attr(object: object): this;
    clear(): this;
    connectPortal(portal: Portal,timeout:number): nodeMethods;
    getElement(): HTMLElement;
    static newPortal(parent: string, newChild: string): Portal;
}

import type { OverlaysMethods } from "./extensions/overlays";
import type { Components } from "./extensions/components";
import type { Effects } from "./extensions/effects";

export interface nodeMethods {
    overlays(): OverlaysMethods;
    components(): Components;
    effects(): Effects;
}