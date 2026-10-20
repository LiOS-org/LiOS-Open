import { EventManager } from "../eventManager.js";
import { nodeMethods } from "../nodeMethods.js";
import { specialElements } from "../specialElements.js";

export class View{
    #instance;
    #newNodeMethods;
    constructor(instance, sampleVDOM,rootElement,nodeMethodsMaker) {
        const defaultVDOM = structuredClone(sampleVDOM);
        this.#instance = instance;
        this.childVDOM = structuredClone(sampleVDOM);
        this.vDOM = structuredClone(sampleVDOM);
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
        return {
            child: (tagName) => {
                tagName = tagName.toLowerCase();
                if (specialElements.has(tagName)) {
                    throw new Error(`Cannot create "view" inside another "view".`, {
                        cause: "Nested view elements are not allowed."
                    });
                };
                const element = document.createElement(tagName);
                const newVDOM = structuredClone(this.childVDOM);
                newVDOM.tagName = tagName;
                newVDOM.parent = viewVDOM;
                newVDOM.element = element;
                const nodeMethodsInstance = new nodeMethods(() => element, newVDOM, this.#instance.styleEngine);
                nodeMethodsInstance.owner = this.#instance.owner;
                viewVDOM.children.push(nodeMethodsInstance.vDOM);
                if (this.currentView === viewName) {
                    this.root.appendChild(element);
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
        const newVDOM = structuredClone(this.childVDOM);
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