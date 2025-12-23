import { getBridge } from "../runtime/bridge.js";

export const actions = {
    requestLogin() {
        getBridge().dispatch("auth:login");
    },

    addToCart(productId, quantity = 1) {
        getBridge().dispatch("cart:add", {
            productId,
            quantity
        });
    },

    checkout() {
        getBridge().dispatch("checkout:start");
    },

    navigate(path) {
        getBridge().dispatch("navigation", { path });
    }
};