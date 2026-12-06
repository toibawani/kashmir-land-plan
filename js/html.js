/**
 * Safe HTML tagged template.
 *
 * The app builds markup as strings with hand-applied `escapeHtml()` calls, which
 * is one missed call away from a cross-site scripting bug. This module replaces
 * that with an `html` tagged template that escapes every interpolated value by
 * default, and applies the right escaping for the context the value sits in:
 *
 *   - text content: HTML entity escaping
 *   - attribute values (double-quoted): HTML entity escaping plus quote escaping
 *   - URL attributes (href, src, action): URL validation plus escaping
 *
 * Usage:
 *   var markup = html`<p class="name">${userInput}</p>`;
 *   element.innerHTML = markup;
 *
 * Values that are already trusted markup (produced by this module or another
 * template call) are marked with `html.trusted(value)` and inserted verbatim.
 * Never pass untrusted data through `html.trusted`.
 *
 * Interface
 *   html`...`                    tagged template, returns a safe string
 *   html.trusted(markup)        wrap trusted markup so it is not re-escaped
 *   html.escape(value, context)  escape a single value ("text" | "attr" | "url")
 *   html.isTrusted(value)        true when the value is a trusted wrapper
 */
(function () {
  "use strict";

  var TRUSTED = "__mlmp_trusted_html__";

  /** Escape a string for an HTML text node. */
  function escapeText(value) {
    if (value == null) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /** Escape a string for a double-quoted attribute value. */
  function escapeAttr(value) {
    if (value == null) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /** Validate and escape a URL for href/src/action attributes. */
  function escapeUrl(value) {
    if (value == null) return "";
    var text = String(value).trim();
    // Reject javascript: and data: URLs outright; they never belong in a link.
    if (/^(javascript|data|vbscript):/i.test(text)) return "";
    // Relative URLs and http(s) are allowed. Other schemes (mailto:, tel:)
    // are allowed only when they look like a real scheme.
    if (/^[a-z][a-z0-9+.-]*:/i.test(text) && !/^(https?|mailto|tel|ftp):/i.test(text)) {
      return "";
    }
    return escapeAttr(text);
  }

  /** Wrap trusted markup so the template does not escape it again. */
  function trusted(markup) {
    return { __mlmp_trusted: TRUSTED, value: String(markup == null ? "" : markup) };
  }

  function isTrusted(value) {
    return !!value && typeof value === "object" && value.__mlmp_trusted === TRUSTED;
  }

  /**
   * Escape a single value for the given context.
   *   context: "text" (default), "attr", or "url"
   */
  function escape(value, context) {
    if (isTrusted(value)) return value.value;
    if (context === "attr") return escapeAttr(value);
    if (context === "url") return escapeUrl(value);
    return escapeText(value);
  }

  /**
   * Tagged template. Walks the static parts and interpolations, escaping each
   * value according to the context detected from the preceding static text.
   *
   * Context detection is deliberately simple: it looks at the last few
   * characters of the accumulated static text to decide whether the next
   * interpolation lands in an attribute value, a URL attribute, or text.
   */
  function html(strings) {
    var values = Array.prototype.slice.call(arguments, 1);
    var result = "";
    for (var i = 0; i < strings.length; i++) {
      result += strings[i];
      if (i < values.length) {
        var value = values[i];
        // Detect context from the tail of the accumulated result.
        var tail = result.slice(-60).toLowerCase();
        var context = "text";
        // URL attribute: href="...", src="...", action="..."
        if (/(href|src|action)\s*=\s*["']?$/.test(tail)) {
          context = "url";
        } else if (/=\s*["']?$/.test(tail)) {
          context = "attr";
        }
        if (isTrusted(value)) {
          result += value.value;
        } else if (Array.isArray(value)) {
          result += value
            .map(function (v) {
              return isTrusted(v) ? v.value : escapeText(v);
            })
            .join("");
        } else {
          result += escape(value, context);
        }
      }
    }
    return result;
  }

  html.trusted = trusted;
  html.escape = escape;
  html.isTrusted = isTrusted;
  html.escapeText = escapeText;
  html.escapeAttr = escapeAttr;
  html.escapeUrl = escapeUrl;

  // Expose for tests and for other modules.
  if (typeof window !== "undefined") {
    window.MLMP_HTML = html;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = html;
  }
})();