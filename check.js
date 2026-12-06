#!/usr/bin/env node
// Check a list of URLs and report status and latency.
const urls = process.argv.slice(2);
const TIMEOUT_MS = 15000;

if (urls.length === 0) {
  console.error('Usage: node check.js <url> [url...]');
  process.exit(2);
}

async function check(url) {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'user-agent': 'site-check/1.0' },
    });
    return { url, status: response.status, elapsed: Date.now() - started };
  } catch (error) {
    const reason = error.name === 'AbortError' ? 'timeout' : error.message;
    return { url, status: 0, elapsed: Date.now() - started, reason };
  } finally {
    clearTimeout(timer);
  }
}

(async () => {
  let failed = 0;
  for (const url of urls) {
    const result = await check(url);
    if (result.status === 0 || result.status >= 400) failed += 1;
    const status = result.status === 0 ? 'ERR' : String(result.status);
    const note = result.status === 0 ? ` (${result.reason})` : '';
    console.log(`${status.padEnd(4)} ${String(result.elapsed).padStart(5)} ms  ${url}${note}`);
  }
  process.exit(failed > 0 ? 1 : 0);
})();
