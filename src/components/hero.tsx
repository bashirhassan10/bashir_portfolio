"use client";
import { useEffect, useState } from "react";
import AnimatedRole from "./animated-role";

export function Hero() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const handleStorage = () => {
      setDark(JSON.parse(localStorage.getItem("portfolio-theme") || "true"));
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  return null;
}