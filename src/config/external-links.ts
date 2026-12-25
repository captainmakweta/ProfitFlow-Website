const FALLBACK_WEB_APP_URL = "https://profitflow-27e52.web.app";
const SUPPORT_EMAIL = "support@profitflowafrica.com";
const SUPPORT_WHATSAPP_NUMBER = "255747461440";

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

function webAppRoute(baseUrl: string, route: string): string {
  const url = new URL(baseUrl);
  url.pathname = route;
  url.search = "";
  url.hash = "";
  return url.toString().replace(/\/$/, "");
}

const webAppUrl = validatedHttpsUrl(
  process.env.NEXT_PUBLIC_PROFITFLOW_WEB_APP_URL,
  FALLBACK_WEB_APP_URL,
);

export const externalLinks = Object.freeze({
  webApp: webAppUrl,
  webAppRegistration: webAppRoute(webAppUrl, "/register"),
  webAppPasswordRecovery: webAppRoute(webAppUrl, "/forgot-password"),
  supportEmail: `mailto:${SUPPORT_EMAIL}`,
  supportWhatsApp: `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}`,
  googlePlay: "https://play.google.com/store/apps/details?id=com.profitflow.profitflow",
  androidApk: "https://github.com/captainmakweta/ProfitFlow-Website/releases/download/android-v1.0.16/ProfitFlow-1.0.16.apk",
  androidApkFileName: "ProfitFlow-1.0.16.apk",
  androidApkVersion: "1.0.16",
  androidApkSizeLabel: "134 MB",
});
