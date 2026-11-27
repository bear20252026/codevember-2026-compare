function n() {
  if (typeof location > "u" || typeof navigator > "u") return !1;
  const e = new URLSearchParams(location.search).get("device");
  if (e === "mobile" || e === "desktop") return e === "mobile";
  const t = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/.test(t) || /Macintosh/.test(t) && navigator.maxTouchPoints > 1
}
export {
  n as i
};