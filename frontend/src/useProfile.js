import { useEffect, useState } from "react";
import bundled from "./data/profile.json";

/**
 * Starts with the bundled profile (so the page renders instantly and works
 * even if the API is down), then swaps in the live data from Spring Boot.
 */
export default function useProfile() {
  const [profile, setProfile] = useState(bundled);
  const [source, setSource] = useState("bundled");

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/profile", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => { setProfile(data); setSource("api"); })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  return { profile, source };
}
