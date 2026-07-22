import { useEffect, useState } from "react";

interface Props {
  text: string;
  active: boolean;
  speed?: number;
}

export default function TypingText({
  text,
  active,
  speed = 20,
}: Props) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {

    if (!active) {
      setDisplayed("");
      return;
    }

    let i = 0;

    const interval = setInterval(() => {

      setDisplayed(text.slice(0, i + 1));

      i++;

      if (i >= text.length) {
        clearInterval(interval);
      }

    }, speed);

    return () => clearInterval(interval);

  }, [text, speed, active]);

  return (
    <>
      {displayed}
      {active && displayed.length < text.length && (
        <span className="animate-pulse">|</span>
      )}
    </>
  );
}