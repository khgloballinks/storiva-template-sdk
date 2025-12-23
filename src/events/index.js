import { getBridge } from "../bridge/index.js";

export const events = {
    on(event, handler) {
        getBridge().on(event, handler);
    },

    off(event, handler) {
        getBridge().off(event, handler);
    }
};