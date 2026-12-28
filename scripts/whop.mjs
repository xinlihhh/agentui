export async function authorize(key, env) {
  if (!key) return 401;
  if (
    !env.WHOP_API_KEY ||
    !env.WHOP_PRODUCT_ID ||
    !/^[A-Za-z0-9_-]{8,128}$/.test(key)
  )
    return 403;
  try {
    const result = await fetch(
      "https://api.whop.com/api/v1/memberships/" + encodeURIComponent(key),
      {
        headers: {
          Authorization: "Bearer " + env.WHOP_API_KEY,
          "Api-Version-Date": "2026-12-23",
        },
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );
    if (result.status === 404) return 403;
    if (!result.ok) return 503;
    const m = await result.json();
    return m.license_key === key &&
      m.product?.id === env.WHOP_PRODUCT_ID &&
      ["active", "completed"].includes(m.status)
      ? 200
      : 403;
  } catch {
    return 503;
  }
}
