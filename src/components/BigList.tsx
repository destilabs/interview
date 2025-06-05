import { v4 as uuid } from "uuid";

export function BigList() {
    return (
        <>
            {new Array(5_000).fill(0).map((_, i) => (
                <div key={uuid()} style={{ padding: 4 }}>
                    Row {i}
                </div>
            ))}
        </>
    );
}
