import { EventManager } from "../eventManager.js";
import { specialElements } from "../specialElements.js";

function cloneVDOM(source, seen = new WeakMap()) {
    if (source === null || typeof source !== "object") {
        return source;
    }
    // If it is a DOM node, keep by reference instead of attempting to clone
    if (typeof source.nodeType === "number" || (typeof Node !== "undefined" && source instanceof Node)) {
        return source;
    }
    if (seen.has(source)) {
        return seen.get(source);
    }
    if (Array.isArray(source)) {
        const copy = [];
        seen.set(source, copy);
        for (let i = 0; i < source.length; i++) {
            copy[i] = cloneVDOM(source[i], seen);
        }
        return copy;
    }
    const copy = {};
    seen.set(source, copy);
    for (const [key, value] of Object.entries(source)) {
        if (key === "parent") {
            // Keep parent reference to avoid traversing/cloning the ancestor tree
            copy[key] = value;
        } else if (value && typeof value === "object" && (typeof value.nodeType === "number" || (typeof Node !== "undefined" && value instanceof Node))) {
            copy[key] = value;
        } else if (typeof value === "object" && value !== null) {
            copy[key] = cloneVDOM(value, seen);
        } else {
            copy[key] = value;
        }
    }
    return copy;
}

export class View{
    #instance;
    #newNodeMethods;
    constructor(instance, sampleVDOM, rootElement, nodeMethodsMaker) {
        this.#instance = instance;
        this.childVDOM = cloneVDOM(sampleVDOM);
        this.vDOM = cloneVDOM(sampleVDOM);
        this.vDOM.isView = true;
        this.vDOM.views = [];
        this.viewsMap = new Map();
        this.#instance.vDOM.children.push(this.vDOM);
        this.currentView = "default";
        this.root = rootElement;
        this.#newNodeMethods = nodeMethodsMaker;
        this.anchor = document.createComment("lios-view-anchor");
        this.root.appendChild(this.anchor);
        this.eventManager = new EventManager(this.vDOM, null);
        this.newView("default");
    };
    getView = (viewName = "default") => {
        if (!this.viewsMap.has(viewName)) {
            throw new Error(`View "${viewName}" does not exist.`, {
                cause: "The specified view name is not found in the views map."
            });
        };
        const viewVDOM = this.viewsMap.get(viewName);
        const svgTags = [
            "svg",
            "path",
            "circle",
            "rect",
            "line",
            "ellipse",
            "polygon",
            "polyline"
        ];
        return {
            child: (tagName,timeout = null) => {
                tagName = tagName.toLowerCase();
                if (specialElements.has(tagName)) {
                    throw new Error(`Cannot create "view" inside another "view".`, {
                        cause: "Nested view elements are not allowed."
                    });
                };
                let element;
                if (svgTags.includes(tagName)) {
                    element = document.createElementNS(
                        "http://www.w3.org/2000/svg",
                        tagName
                    );
                } else {
                    element = document.createElement(tagName);
                }
                const newVDOM = cloneVDOM(this.childVDOM);
                newVDOM.tagName = tagName;
                newVDOM.parent = viewVDOM;
                newVDOM.element = element;
                const nodeMethodsInstance = this.#newNodeMethods(element, newVDOM);
                viewVDOM.children.push(nodeMethodsInstance.vDOM);
                if (this.currentView === viewName) {
                    this.root.insertBefore(element, this.anchor);
                };
                this.eventManager.specialEventDispatcher("newchild", nodeMethodsInstance);
                if (timeout !== null) {
                    setTimeout(() => {
                        nodeMethodsInstance.remove();
                    }, timeout);
                };
                return nodeMethodsInstance;
            }
        };
    };

    newView = (viewName) => {
        if (this.viewsMap.has(viewName)) {
            throw new Error(`View "${viewName}" already exists.`, {
                cause: "The specified view name is already present in the views map."
            });
        };
        this.vDOM.views.push(viewName);
        const newVDOM = cloneVDOM(this.childVDOM);
        newVDOM.isView = true;
        newVDOM.parentElement = this.root;
        newVDOM.viewName = viewName;
        this.viewsMap.set(viewName, newVDOM);
        const newView = this.getView(viewName);

        this.eventManager.specialEventDispatcher("newview",newVDOM);

        return newView;
    };

    switchView = (viewName) => {
        if (!this.viewsMap.has(viewName)) {
            throw new Error(`View "${viewName}" does not exist.`, {
                cause: "The specified view name is not found in the views map."
            });
        };
        const currentVDOM = this.viewsMap.get(this.currentView);
        for (const child of currentVDOM.children) {
            const nodeMethodsInstance = this.#newNodeMethods(child.element, child);
            nodeMethodsInstance.remove(true, true);
        };
        this.currentView = viewName;
        const fragment = document.createDocumentFragment();
        const newVDOM = this.viewsMap.get(viewName);
        for (const child of newVDOM.children) {
            fragment.appendChild(child.element);
        };
        this.root.insertBefore(fragment, this.anchor);
        const viewInfo = this.getView(viewName);
        this.eventManager.specialEventDispatcher("viewchange",newVDOM);
        return viewInfo;
    };

    on = (event, callback) => {
        this.eventManager.on(event, callback);
        return this;
    };

    off = (event, callback) => {
        this.eventManager.off(event, callback);
        return this;
    };

    parent = () => {
        return this.#instance;
    };

    remove = () => {
        for (const [_, viewVDOM] of this.viewsMap) {
            for (const child of viewVDOM.children) {
                if (child.element && child.element.parentElement) {
                    child.element.remove();
                }
            }
        }
        if (this.anchor && this.anchor.parentElement) {
            this.anchor.remove();
        }
        if (this.#instance?.vDOM?.children) {
            const index = this.#instance.vDOM.children.indexOf(this.vDOM);
            if (index > -1) {
                this.#instance.vDOM.children.splice(index, 1);
            }
        }
        this.eventManager.specialEventDispatcher("ondelete", this.vDOM);
        return this.#instance;
    };

    deleteView = (viewName) => {
        if (viewName === "default") {
            throw new Error(`Cannot delete the default view.`, {
                cause: "The default view is a required view and cannot be removed."
            });
        };
        if (this.currentView === viewName) { 
            this.switchView("default");
        };
        if (!this.viewsMap.has(viewName)) {
            throw new Error(`View "${viewName}" does not exist.`, {
                cause: "The specified view name is not found in the views map."
            });
        };
        const viewVDOM = this.viewsMap.get(viewName);
        for (const child of viewVDOM.children) {
            const nodeMethodsInstance = this.#newNodeMethods(child.element, child);
            nodeMethodsInstance.remove();
        };
        this.viewsMap.delete(viewName);
        const index = this.vDOM.views.indexOf(viewName);
        if (index > -1) {
            this.vDOM.views.splice(index, 1);
        };
        this.eventManager.specialEventDispatcher("deleteview", viewVDOM);
    };
};