/** The strict, nonce-based policy Google documents for AdSense: https://support.google.com/adsense/answer/16283098 */
export const strictAdCsp = (nonce: string) =>
  [
    "object-src 'none'",
    `script-src 'nonce-${nonce}' 'unsafe-inline' 'unsafe-eval' 'strict-dynamic' https: http:`,
    "base-uri 'none'",
  ].join('; ')
