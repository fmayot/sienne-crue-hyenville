// Public Web Push configuration for Sienne Alerte Crue PWA
// Note: VAPID_PUBLIC_KEY is intentionally public (required by browser PushManager).
// Set PUSH_WORKER_URL once your Cloudflare Worker (cloudflare-worker/) is deployed.
window.SIENNE_PUSH_CONFIG = {
  VAPID_PUBLIC_KEY: "BCYyU3ZeFXlw1Lps6tyYhA3On1E8B-NK16qB3TkqIHr7rZckab2FoTwYH6Mdwkbkj14tqO9n4s5mLlIPjIipVg4",
  PUSH_WORKER_URL: "",
};
