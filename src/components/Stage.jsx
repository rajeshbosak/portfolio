import { useEffect, useRef } from "react";
import { startStage } from "../stage/engine";

export default function Stage() {
  const ref = useRef(null);
  useEffect(() => startStage(ref.current), []);
  return <canvas ref={ref} className="stage" aria-hidden="true" />;
}
