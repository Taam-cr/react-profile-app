import { useState } from "react";

function Counter() {
    const [count, setConut] = useState(0);

    function increase() {
        setConut(count + 1);
    }

    function decrease() {
        setConut(count - 1);
    }

    function reset() {
        setConut(0);
    }

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h2>Counter App</h2>
            <p>Giá trị hiện tại: {count}</p>
            <button onClick={decrease}>-</button>
            <button onClick={increase}>+</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

export default Counter;