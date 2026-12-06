"use client";
import { useEffect, useState } from "react";

export function AnimatedRole() {
  const [text, setText] = useState("");
  const texts = [
    "Full Stack Developer",
    "Backend Engineer",
    "AI Workflow Builder",
    "Problem Solver",
  ];
  const indices = [0, 1, 2, 3];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setText(texts[index]);
      setIndex((i) => (i + 1) % texts.length);
    }, 2000);
    return () => clearTimeout(timer);
  }, [index]);

  return <span className="typing-cursor">{text}</span>;
}