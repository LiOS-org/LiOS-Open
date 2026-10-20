import { elementMethods } from "./elementMethods.js";
import { element } from "./aboutElement.js";
import { specialElements } from "./specialElements.js";
import { EventManager } from "./eventManager.js";
export class nodeMethods {
    #vDOM;
    #styleEngine;
    #ctx;
    #eventManagerLoader = false;
    #newNodeMethods = (element, vDOM) => {
        const nm = new nodeMethods(
            () => element,
            vDOM, this.#styleEngine, this.#ctx
        );
        nm.owner = this.owner;
        nm.initializeExtensions();
        nm.loadEventManager()
        return nm;
    };
    extensions = {};
    initFunctions = [];
    constructor(getElement, vDOM, styleEngine, context) {
        this.getElement = getElement;
        this.#vDOM = vDOM;
        this.element = element.call(this);
        this.#vDOM.identifier ||= `lios-${crypto.randomUUID().split("-")[0]}`;
        this.#styleEngine = styleEngine;
        this.#ctx = context;
    };
    
    initializeExtensions() {
        for (const [name, extension] of Object.entries(this.owner.extensions)) {
            this[name] = extension.method;
            
        };
        this.owner.initFunctions.forEach(fn => fn.call(this, this.#ctx));
    };
    loadEventManager() {
        if (this.#eventManagerLoader) return;
        this.eventManager = new EventManager(this.#vDOM, this.getElement());
    };

    get vDOM() {
        return this.#vDOM;
    };
    get ctx() {
        return this.#ctx;
    };
    get styleEngine() {
        return this.#styleEngine;
    };
    text(value) {
        const root = this.getElement();
        root.textContent = value;
        this.vDOM.text = value;
        return this;
    };
    child(tagName) {
        const root = this.getElement();
        tagName = tagName.toLowerCase();
        let childElement;
        let specialElement = null;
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
        const childVDOM = {
            tagName: tagName,
            children: [],
            parent: this.vDOM
        };
        if (svgTags.includes(tagName)) {
            childElement = root.appendChild(
                document.createElementNS(
                    "http://www.w3.org/2000/svg",
                    tagName
                )
            );
        } else if (specialElements.has(tagName)) {
            const SpecialElementClass = specialElements.get(tagName);
            childVDOM.parent = null;
            specialElement =  new SpecialElementClass(this, childVDOM,this.getElement(),this.#newNodeMethods);
        }else {
            childElement = root.appendChild(
                document.createElement(tagName)
            );
        };

        childVDOM.element = childElement;
        this.vDOM.children.push(childVDOM);

        // const nm = new nodeMethods(
        //     () => childElement,
        //     childVDOM, this.#styleEngine
        // );
        // nm.owner = this.owner;
        // nm.initializeExtensions();

        const handler = elementMethods[tagName];
        const nm = this.#newNodeMethods(childElement, childVDOM);

        if (handler) {
            handler.call(nm);
        };

        if(specialElement === null){
            this.eventManager.specialEventDispatcher("newchild", nm);
            return nm;
        } else {
            this.eventManager.specialEventDispatcher("newchild", specialElement);
            return specialElement;
        };
    };
    svg(svgString) {
        const vector = this.child("svg");
        vector.parse(svgString);
        return vector;
    };
    parent() {
        if (!this.vDOM.parent) return this;
        // const nm = new nodeMethods(
        //     () => this.getElement().parentElement,
        //     this.vDOM.parent, this.#styleEngine
        // );
        // nm.owner = this.owner;
        // nm.initializeExtensions();
        return this.#newNodeMethods(this.getElement().parentElement, this.vDOM.parent);
    };
    style(pseudoState) {
        const state = pseudoState;
        const instance = this.#styleEngine.style(this.vDOM, this, state);
        this.class.add(this.vDOM.identifier);


        return instance;
    }
    property(object) {
        const root = this.getElement();
        this.vDOM.property = this.vDOM.property || {};

        for (const [key, value] of Object.entries(object)) {
            this.style().set({
                [key]: value
            });
            this.vDOM.property[key] = value;
        }
        return this;
    };

    on(event, callback) {
        this.eventManager.on(event, callback);
        return this;
    };
    off(event, callback) {
        this.eventManager.off(event, callback);
        return this;
    };
    label(value) {
        this.attr({

            "aria-label": value

        });
        return this;
    };
    removeAllListeners() {
        const root = this.getElement();
        if (this.vDOM.events) {
            for (const [event, callbacks] of Object.entries(this.vDOM.events)) {
                callbacks.forEach(callback => {
                    root.removeEventListener(event, callback);
                });
            }
            this.vDOM.events = {};
        }
        return this;
    };
    remove(preserveStyle = false,preserveVDOM = false) {
        const root = this.getElement();
        // if (root.parentElement) {
        //     root.parentElement.removeChild(root);
        // };
        root.remove();
        if (!preserveStyle) {
            this.style().remove();
        };
        let parentNode = null;
        this.eventManager.specialEventDispatcher("ondelete", this.vDOM);
        if (this.vDOM.parent && !preserveVDOM) {
            const siblings = this.vDOM.parent.children;
            const index = siblings.indexOf(this.vDOM);
            if (index > -1) {
                siblings.splice(index, 1);
            }
            parentNode = this.vDOM.parent;
        };
        this.#vDOM = {};
        if (parentNode) {
            this.removeAllListeners();
            return this.#newNodeMethods(root.parentElement, parentNode);
        };
        this.removeAllListeners();
        return this;
    };
    id(value) {
        const root = this.getElement();
        root.id = value;
        this.vDOM.id = value;
        return this;
    };
    get class() {
        const root = this.getElement();
        return {
            add: (...classNames) => {
                classNames.forEach(className => {
                    root.classList.add(className);
                    this.vDOM.class = this.vDOM.class || [];
                    if (!this.vDOM.class.includes(className)) {
                        this.vDOM.class.push(className);
                    }
                });
                return this;
            },
            remove: (...classNames) => {
                classNames.forEach(className => {
                    root.classList.remove(className);
                    if (this.vDOM.class) {
                        const index = this.vDOM.class.indexOf(className);
                        if (index > -1) {
                            this.vDOM.class.splice(index, 1);
                        }
                    }
                });
                return this;
            }
        };
    };
    attr(object) {
        const root = this.getElement();
        for (const [name, value] of Object.entries(object)) {
            root.setAttribute(name, value);
            this.vDOM.attributes = this.vDOM.attributes || {};
            this.vDOM.attributes[name] = value;
        };
        return this;
    };
    clear() {
        if (this.vDOM.parent === null) throw new Error("Can not clear root node");
        const element = this.getElement();
        element.innerHTML = "";
        this.vDOM.children = [];
        this.vDOM.text = "";
        this.removeAllListeners();
        return this;
    };
    connectPortal(portal) {
        if (portal.isConnected) throw new Error("A portal can only only be connected once.");
        const root = portal.mountTarget;
        const child = root.appendChild(portal.element)
        portal.parent = this.vDOM;
        portal.isConnected = true;
        const handler = elementMethods[portal.tagName];
        const nm = this.#newNodeMethods(child, portal);
        if (handler) {
            handler.call(nm);
        };
        this.vDOM.children.push(portal);
        return nm;
    };

    // Static Methods

    static newPortal(parent, newChild) {
        const portalParent = document.querySelector(parent);
        const child = document.createElement(newChild);
        const vDOM = {
            tagName: newChild,
            children: [],
            mountTarget: portalParent,
            parent: null,
            element: child,
            text: "",
            style: {},
            isPortal: true,
            isConnected: false
        };
        return vDOM;
    };
};
