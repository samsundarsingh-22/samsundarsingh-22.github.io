import { useEffect, useState } from "react";
import { FiInfo, FiUsers } from "react-icons/fi";
import "./VisitorCounts.css";

// A shared counter per period. The browser keeps two flags, never a visitor ID.
const prefix = "ssse_academic_7e41a9_";
const istOffset = 330 * 60 * 1000;
const istDay = () => new Date(Date.now() + istOffset).toISOString().slice(0, 10);

async function count(period, stamp) {
  const marker = prefix + period;
  const key = prefix + stamp.replace(/-/g, "");
  let counted = true;
  try {
    counted = localStorage.getItem(marker) === stamp;
  } catch {
    // Without persistent storage, only read the count. Don't recount every reload.
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const action = counted ? "get" : "hit";
    const res = await fetch("https://countapi.mileshilliard.com/api/v1/" + action + "/" + key, {
      credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const value = Number(data.value);
    if (data.key !== key || !/^\d+$/.test(data.value) || !Number.isSafeInteger(value)) return null;
    if (!counted) localStorage.setItem(marker, stamp);
    return value;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function loadVisitors() {
  const read = async () => {
    const day = istDay();
    const [today, overall] = await Promise.all([count("day", day), count("first", "overall")]);
    return {day, today, overall};
  };
  // Serialize the first visit across tabs when supported.
  return navigator.locks ? navigator.locks.request(prefix, read) : read();
}

const format = n => n == null ? "—" : n.toLocaleString("en-IN");

export default function VisitorCounts() {
  const [visitors, setVisitors] = useState(null);

  useEffect(() => {
    if (window.location.hostname !== "samsundarsingh-22.github.io") return;
    let stopped = false;
    let loading = false;
    let timer;
    async function refresh() {
      if (stopped || loading || document.hidden) return;
      loading = true;
      try {
        const result = await loadVisitors();
        if (!stopped) setVisitors(result);
      } finally {
        loading = false;
        if (!stopped) {
          clearTimeout(timer);
          const untilMidnight = 86400000 - ((Date.now() + istOffset) % 86400000);
          timer = setTimeout(refresh, Math.min(untilMidnight, 300000));
        }
      }
    }
    document.addEventListener("visibilitychange", refresh);
    timer = setTimeout(refresh, 0);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <details className="site-visitors">
    <summary>
      <FiUsers aria-hidden="true" /><b>Visitors</b>
      <span>Today (IST) <strong>{format(visitors?.today)}</strong></span>
      <span>Overall <strong>{format(visitors?.overall)}</strong></span>
      <FiInfo aria-hidden="true" />
    </summary>
    <p>These estimates count each browser once per day and once overall since 22 December 2026.
      A new day starts at midnight in India. Different devices or clearing site data can result in repeat counts.</p>
    <p>This site saves two markers in your browser, not a visitor ID.
      Requests to <a href="https://countapi.mileshilliard.com/" target="_blank" rel="noreferrer">Count API</a> include
      your IP address and a shared counter name. A dash means the count is unavailable.</p>
  </details>;
}
