import { useRuntime } from "../runtime/context.js";

export function useCart() {
    const runtime = useRuntime();
    return runtime.cart;
}