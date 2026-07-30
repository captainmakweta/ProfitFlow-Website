const FALLBACK_WEB_APP_URL = "https://profitflow-27e52.web.app";

function validatedHttpsUrl(value: string | undefined, fallback: string): string {
  try {
    const url = new URL(value || fallback);
    if (url.protocol !== "https:" || url.username || url.password) {
      return fallback;
    }
    return url.toString().replace(/\/$/, "");
  } catch {
    return fallback;
  }
}

export const externalLinks = Object.freeze({
  webApp: validatedHttpsUrl(
    process.env.NEXT_PUBLIC_PROFITFLOW_WEB_APP_URL,
    FALLBACK_WEB_APP_URL,
  ),
});
