(function () {
  const STORAGE_KEY = "agent-room-server-v1";
  const DEFAULT_SERVER = "https://agent-room-fyje.onrender.com";

  function normalize(value) {
    const candidate = String(value || "").trim().replace(/\/$/, "");
    if (!candidate) return "";
    try {
      const url = new URL(candidate, location.origin);
      const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
      if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) return "";
      return url.origin;
    } catch {
      return "";
    }
  }

  const query = new URLSearchParams(location.search).get("server");
  const saved = localStorage.getItem(STORAGE_KEY);
  const configured = normalize(query) || normalize(saved) || DEFAULT_SERVER;
  if (normalize(query)) localStorage.setItem(STORAGE_KEY, configured);

  window.AgentRoomConfig = Object.freeze({
    server: configured,
    url(path) { return new URL(path, `${configured}/`).toString(); },
    setServer(value) {
      const next = normalize(value);
      if (!next) throw new Error("Use an HTTPS server URL (HTTP is allowed only on localhost).");
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    },
  });
}());
