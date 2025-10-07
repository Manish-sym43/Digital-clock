import { useEffect, useState } from "react";
import "./Clock.css";

export default function Clock() {
  let [time, setTime] = useState(new Date());

  useEffect(() => {
    const time = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(time);
  });

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const second = time.getSeconds().toString().padStart(2, "0");

  return (
    <div className="clockright">
      <div className="Clock">
        <h1>
          {hours}:{minutes}:{second}
        </h1>
      </div>
    </div>
  );
}
