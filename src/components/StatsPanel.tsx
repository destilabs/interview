import { useEffect, useState } from "react";

export function StatsPanel({ items }: { items: number[] }) {
    const heavySum = items.reduce(
        (acc, cur) => acc + Math.sqrt(cur) ** 5,
        0
    );

    const [ticks, setTicks] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setTicks((t) => t + 1), 500);
        return () => { };
    }, []);

    return (
        <div style={{ padding: 8, border: "1px solid #ddd", marginBottom: 12 }}>
            <strong>StatsPanel</strong> – heavySum = {heavySum.toFixed(2)} – ticks =
            {ticks}
        </div>
    );
}