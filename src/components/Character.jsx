import { useState } from "react";

const MAX = 200;

function Character() {
    const [text, setText] = useState("");
    const count = text.length;
    const percent = count / MAX;

    const color = count > MAX ? "red" : percent >= 0.8 ? "yellow" : "white";

    return (
        <>
            <textarea style={{ color, height: 100, width: 200 }}
                placeholder="Enter Text...."
                value={text}
                onChange={(e) => setText(e.target.value)}
            /> <br />
            <span>
                Character Count: {count} / {MAX}
            </span>
            <br /> <br />
            <button disabled={count > MAX}>Submit</button>
        </>
    )
}

export default Character;