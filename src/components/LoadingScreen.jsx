import { useEffect, useState } from "react";
import logo from "../assets/kromoo-logo.png";

const MIN_VISIBLE_MS = 1100; // tiempo mínimo para que no parpadee

export default function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let timer;

    const finish = () => {
      const elapsed = performance.now() - start;
      timer = setTimeout(() => setDone(true), Math.max(0, MIN_VISIBLE_MS - elapsed));
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    document.body.style.overflow = "";
    const t = setTimeout(() => setRemoved(true), 800); // tras el fade, se desmonta
    return () => clearTimeout(t);
  }, [done]);

  useEffect(() => {
    if (!done) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [done]);

  if (removed) return null;

  return (
    <div className={`loading-screen ${done ? "is-done" : ""}`} aria-hidden={done}>
      <img src={logo} alt="kromoo solutions" className="loading-logo" draggable="false" />
      <div className="loading-bar" />
    </div>
  );
}
