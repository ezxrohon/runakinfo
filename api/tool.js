// Vercel serverless API proxy. Only public, non-sensitive tools are exposed.
const BASE = "https://gpsirera-lookup.vercel.app";
const PIN = "https://seongxpinterest.vercel.app";

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") return res.status(405).json({ success:false, error:"Method not allowed" });
  const tool = String(req.query.tool || "");
  const q = String(req.query.q || "").trim();
  if (q.length > 120) return res.status(400).json({ success:false, error:"Input is too long" });

  let url;
  const enc = encodeURIComponent(q);
  switch (tool) {
    case "weather":
      if (!q || !/^[\p{L}\p{N} .,'-]+$/u.test(q)) return res.status(400).json({success:false,error:"Enter a valid city name"});
      url = `${BASE}/weather/${enc}`; break;
    case "bgmi":
      if (!/^\d{5,20}$/.test(q)) return res.status(400).json({success:false,error:"Enter a valid numeric BGMI UID"});
      url = `${BASE}/bgmi/${enc}`; break;
    case "freefire":
      if (!/^\d{5,20}$/.test(q)) return res.status(400).json({success:false,error:"Enter a valid numeric Free Fire UID"});
      url = `${BASE}/freefire/${enc}`; break;
    case "ip":
      if (!/^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/.test(q)) return res.status(400).json({success:false,error:"Enter a valid IPv4 address"});
      url = `${BASE}/ip/${enc}`; break;
    case "pinterest":
      if (!q) return res.status(400).json({success:false,error:"Enter search keywords"});
      url = `${PIN}/api/search?q=${enc}&limit=7`; break;
    case "pin-image":
      if (!q) return res.status(400).json({success:false,error:"Enter an image prompt"});
      // This endpoint returns an image, so pass it through as an image response.
      url = `${PIN}/ImageGen/?prompt=${enc}`; break;
    case "live":
      url = `${BASE}/cb/live`; break;
    case "cricket-search":
      if (!q) return res.status(400).json({success:false,error:"Enter a team or country code"});
      url = `${BASE}/cb/search?q=${enc}`; break;
    case "player":
      if (!q) return res.status(400).json({success:false,error:"Enter a player name"});
      url = `${BASE}/cb/player/name?q=${enc}`; break;
    default:
      return res.status(400).json({success:false,error:"Unknown tool"});
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const upstream = await fetch(url, { signal: controller.signal, headers: { "Accept":"application/json" } });
    const contentType = upstream.headers.get("content-type") || "application/json";
    if (tool === "pin-image" && upstream.ok && contentType.startsWith("image/")) {
      const bytes = Buffer.from(await upstream.arrayBuffer());
      res.setHeader("Content-Type", contentType);
      res.setHeader("Cache-Control", "public, max-age=300");
      return res.status(200).send(bytes);
    }
    const body = await upstream.text();
    let data;
    try { data = JSON.parse(body); } catch { data = { success:upstream.ok, raw:body.slice(0,5000) }; }
    return res.status(upstream.ok ? 200 : 502).json(data);
  } catch (e) {
    return res.status(502).json({success:false,error:e.name==="AbortError"?"Upstream API timed out":"Unable to reach upstream API"});
  } finally { clearTimeout(timeout); }
};
