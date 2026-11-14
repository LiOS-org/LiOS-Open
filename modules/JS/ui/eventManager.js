const specialEvents = new Set(["newchild", "ondelete", "childdelete", "viewchange", "newview","deleteview"]);

export class EventManager{
    constructor(vDOM, element) {
        this.vDOM = vDOM;
        this.element = element;
        this.vDOM.specialEvents ??= [];
    };

    on(event, callback) {
        const root = this.element;
        if (!specialEvents.has(event) && this.vDOM.isView === true) {
            throw new Error(`Event "${event}" is not allowed on view elements.`, {
                cause: "Only special events are allowed on view elements."
            });
        };
        this.vDOM.events = this.vDOM.events || {};
        this.vDOM.events[event] = this.vDOM.events[event] || [];
        this.vDOM.events[event].push(callback);
        if (!specialEvents.has(event)) {
            if (root) {
                root.addEventListener(event, callback);
            }
        } else {
            this.vDOM.specialEvents.push({ event:event, callback:callback });
        };
    };

    off(event, callback) {
        const root = this.element;
        if (this.vDOM.events && this.vDOM.events[event]) {
            const index = this.vDOM.events[event].indexOf(callback);
            if (index > -1) {
                this.vDOM.events[event].splice(index, 1);
            };
        };
        if (!specialEvents.has(event)) {
            if (root) {
                root.removeEventListener(event, callback);
            }
        } else {
            const index = this.vDOM.specialEvents.findIndex((entry) => entry.event === event && entry.callback === callback);
            if (index > -1) {
                this.vDOM.specialEvents.splice(index, 1);
            };
        };
    };
    specialEventDispatcher = (event, customInfo) => {
        const events = this.vDOM.specialEvents.filter((object) => {
            if (object.event === event) return object;
        });

        for (const event of events) {
            if (!customInfo) {
                event.callback(this.vDOM);
            } else {
                event.callback(customInfo);
            };
        };
    };
}