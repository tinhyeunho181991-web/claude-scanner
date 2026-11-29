
/*
 * Claude SKU Scanner v0.1
 * Public App Store metadata
 * Read-only Shadowrocket script
 */

const TAG = "[ClaudeScanner]";

try {
  const raw = $response.body || "";
  const data = JSON.parse(raw);

  console.log(TAG + " Script activated");

  const apps = Array.isArray(data.results)
    ? data.results
    : [];

  console.log(TAG + " Results: " + apps.length);

  for (const app of apps) {
    if (!/claude/i.test(app.trackName || "")) {
      continue;
    }

    const result = {
      app: app.trackName,
      bundleId: app.bundleId,
      country: app.country,
      currency: app.currency,
      price: app.price,
      version: app.version
    };

    console.log(TAG + " " + JSON.stringify(result));
  }

  console.log(TAG + " Subscription offers not verified");

} catch (error) {
  console.log(TAG + " Error: " + error.message);
}

$done({});
