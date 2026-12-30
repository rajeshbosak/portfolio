import { useEffect, useRef } from "react";
import { addSlot } from "../stage/engine";

// An empty space in the layout that the particles fill. See stage/figures.js
// for the names. Decorative, so hidden from screen readers.
export default function Figure({ name }) {
  const ref = useRef(null);
  useEffect(() => addSlot({ el: ref.current, name }), [name]);
  return <div ref={ref} className="figure" aria-hidden="true" />;
}
