import { ui } from "../../ui";
import { nodeMethods, vDOM } from "../nodeMethods";

type CSSPropertyKey = {
    [K in keyof CSSStyleDeclaration]: CSSStyleDeclaration[K] extends string
        ? K extends number ? never : K
        : never;
}[keyof CSSStyleDeclaration];

type CSSStyleObject = {
    [K in CSSPropertyKey]?: string | number;
} & {
    [customProp: `--${string}`]: string | number;
};

export class ChildController{
    constructor(ruleSheet: CSSRule, node: nodeMethods);
    set(object: CSSStyleObject): nodeMethods;
    unset(...properties: (CSSPropertyKey | `--${string}`)[]): nodeMethods;
    reset(): nodeMethods;
    remove(): nodeMethods;
};

type CSSFluentMethods = {
    [K in CSSPropertyKey]: (value: string | number) => CSSFluent;
};

class CSSFluent {
    rule: CSSRule;
    constructor(rule: CSSRule);
};

interface CSSFluent extends CSSFluentMethods { };

export class StyleEngine{
    constructor();
    style(vDOM: vDOM, myNode: nodeMethods, pseudoState: string): ChildController;
    #insertSheet(sheet: CSSRule, identifier: string): void;
    static cloneStyle(sourceNode: nodeMethods, targetInstance: ui): string;
    static #installedCSS: Set<string>;
    static get installedCSS(): Set<string>;
    static installCSS(url: string): void;
    static connect(node: nodeMethods): CSSFluent;
};