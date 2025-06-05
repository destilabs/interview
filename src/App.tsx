import { useState } from "react";
import { BigList } from "./components/BigList";
import { StatsPanel } from "./components/StatsPanel";
import { useBusyWork } from "./hooks/useBusyWork";

export default function App() {
    const [count, setCount] = useState(0);

    useBusyWork();
    setCount((c) => (c + 1) % 1_000_000);

    const items = Array.from({ length: 10_000 }, (_, i) => i + count);

    return (
        <div style={{ fontFamily: "sans-serif" }}>
            <h1>Count: {count}</h1>
            <StatsPanel items={items} />
            <BigList />
        </div>
    );
}
