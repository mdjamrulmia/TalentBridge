/**
 * TalentBridge — Hardened Anti-Bot & Formula-Injection Guards for Google Apps Script
 *
 * Paste these helper functions into your existing Google Sheet Apps Script project
 * and call `validateAndSanitizeTrackingPayload_(e)` at the top of `doPost(e)`.
 *
 * Protects your Google Sheet & Telegram bot from:
 *  - Oversized spam payloads (> 2 KB)
 *  - Invalid/injected event types (only VIEW and APPLY allowed)
 *  - Malformed Job IDs (digits only, 1–12 chars)
 *  - Google Sheet formula injection (=, +, -, @, \t, \r)
 *  - High-frequency bot floods (global + per-job CacheService rate limiting)
 */

var TB_ALLOWED_EVENTS = { VIEW: true, APPLY: true };
var TB_MAX_BODY_BYTES = 2048;
var TB_MAX_GLOBAL_EVENTS_PER_MIN = 60;
var TB_MAX_SAME_JOB_EVENTS_PER_MIN = 10;

function sanitizeSheetCell_(val, maxLen) {
  var s = String(val == null ? "" : val).trim();
  if (s.length > maxLen) s = s.slice(0, maxLen);
  // Prevent CSV / Google Sheet formula injection
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function validateAndSanitizeTrackingPayload_(e) {
  if (!e || !e.postData || !e.postData.contents) return null;
  var raw = String(e.postData.contents);
  if (raw.length > TB_MAX_BODY_BYTES) return null;

  var data;
  try {
    data = JSON.parse(raw);
  } catch (_) {
    return null;
  }

  var evt = String(data.event || "").toUpperCase();
  var jobId = String(data.jobId || "");
  if (!TB_ALLOWED_EVENTS[evt]) return null;
  if (!/^\d{1,12}$/.test(jobId)) return null;

  // Rate limit via Apps Script CacheService
  var cache = CacheService.getScriptCache();
  var gKey = "tb_g_cnt";
  var jKey = "tb_j_" + evt + "_" + jobId;
  var gCnt = Number(cache.get(gKey) || 0);
  var jCnt = Number(cache.get(jKey) || 0);
  if (gCnt >= TB_MAX_GLOBAL_EVENTS_PER_MIN || jCnt >= TB_MAX_SAME_JOB_EVENTS_PER_MIN) {
    return null;
  }
  cache.put(gKey, String(gCnt + 1), 60);
  cache.put(jKey, String(jCnt + 1), 60);

  return {
    event: evt,
    jobId: jobId,
    title: sanitizeSheetCell_(data.title, 180),
    source: sanitizeSheetCell_(data.source, 60),
    device: sanitizeSheetCell_(data.device, 30),
    country: sanitizeSheetCell_(data.country, 80),
    city: sanitizeSheetCell_(data.city, 80),
    countryCode: sanitizeSheetCell_(data.countryCode, 10),
    timezone: sanitizeSheetCell_(data.timezone, 60)
  };
}
