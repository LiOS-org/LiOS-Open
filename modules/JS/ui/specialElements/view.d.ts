import { nodeMethods } from "../nodeMethods";

type ViewHandle = {
    child(tagName: string): nodeMethods;
};

export class View {
    constructor(instance: nodeMethods, sampleVDOM: object, rootElement: HTMLElement, nodeMethodsMaker: (element: HTMLElement, vDOM: object) => nodeMethods);
    getView(viewName?: string): ViewHandle;
    newView(viewName: string): ViewHandle;
    switchView(viewName: string): ViewHandle;
    deleteView(viewName: string): void;
    parent(): nodeMethods;
    remove(): nodeMethods;
    on(event: string, callback: (...args: any[]) => any): this;
    off(event: string, callback: (...args: any[]) => any): this;
}