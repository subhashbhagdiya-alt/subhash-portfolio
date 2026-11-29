import { useEffect, useState } from "react";
import { nav } from "./data";

/** The last section whose top has passed the upper third of the screen. */
export function useActiveSection() {
  const [active, setActive] = useState<string>(nav[0].id);
  useEffect(() => {
    const update = () => {
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string = nav[0].id;
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && (atEnd || el.getBoundingClientRect().top <= window.innerHeight * 0.35))
          current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}
