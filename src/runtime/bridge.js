
let bridge = null;

export function injectBridge(b) {
    bridge = b;
}

export function getBridge() {
    if (!bridge) {
        throw new Error("Bridge has not been injected");
    }
    return bridge;
}