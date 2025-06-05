import { useEffect } from "react";

export function useBusyWork() {
    useEffect(() => {
        const start = performance.now();
        while (performance.now() - start < 8) { }
    });
}