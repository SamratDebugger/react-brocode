import { useState } from "react";
import "./box.css";
export default function StateMng() {
  const [isRed, setIsRed] = useState(false);
  console.log(isRed);

  return (
    <>
      <button
        onClick={() => setIsRed((prev) => !prev)}
        className="btn"
        id="clicker"
      >
        Click Me
      </button>
      <div className={`box ${isRed ? "bgRed" : "bgBlack"}`} id="tower">
        box
      </div>
    </>
  );
}
