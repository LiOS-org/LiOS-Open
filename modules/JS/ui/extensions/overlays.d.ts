import type { nodeMethods } from "../nodeMethods";
import type { Extension } from "../../ui";

export type PopUp = nodeMethods & {
    open(): void;
    close(): void;
    delete(): void;
    background(value: string): PopUp;
};

export type Window = nodeMethods & {
    open(): void;
    close(): void;
    restore(): void;
    background(value: string): Window;
    setId(value: string): Window;
};

export type OverlaysMethods = {
    popup(): PopUp;
    window(): Window;
};

export const overlays: Extension<() => OverlaysMethods>;

