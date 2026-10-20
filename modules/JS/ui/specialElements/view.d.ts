import { nodeMethods } from "../nodeMethods";

export class View{
    constructor(instance: nodeMethods, sampleVDOM: object, rootElement: HTMLElement, nodeMethodsMaker: (element: HTMLElement, vDOM: object) => nodeMethods);
    getView(viewName?: string): {
        child:(tagName: string) => nodeMethods;
    };
    newView(viewName: string): nodeMethods;
    switchView(viewName: string): nodeMethods;
    deleteView(viewName: string): void;
    on(event: string, callback: (...args: any[]) => any): this;
    off(event: string, callback: (...args: any[]) => any): this;
}