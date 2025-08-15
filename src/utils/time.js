function toJakartaYYYYMMDDHHMMSS(input) {
  if (!input) return null;
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return null;
  const j = new Date(d.getTime() + 7 * 60 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return `${j.getFullYear()}-${pad(j.getMonth() + 1)}-${pad(j.getDate())} ${pad(
    j.getHours()
  )}:${pad(j.getMinutes())}:${pad(j.getSeconds())}`;
}

module.exports = { toJakartaYYYYMMDDHHMMSS };
