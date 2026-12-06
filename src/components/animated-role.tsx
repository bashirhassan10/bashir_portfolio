"use client";
import { useEffect, useState } from "react";

const roleTexts = [
  "Full Stack Developer",
  "Backend Engineer",
  "AI Workflow Builder",
  "Problem Solver",
];

export function AnimatedRole() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setText(roleTexts[index]);
      setIndex((i) => (i + 1) % roleTexts.length);
    }, 2000);
    return () => clearTimeout(timer);
  }, [index]);

  return <span className="typing-cursor">{text}</span>;
}
