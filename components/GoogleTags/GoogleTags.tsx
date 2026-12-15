import Script from 'next/script'

// Tags of the old site, same IDs. The Google Ads conversions are set up inside GTM (by the ads
// contractor) on DOM triggers, so button texts, the tel: link and /thank-you-page must stay as they are.
const GTM_ID = 'GTM-57M7L4P'
const GA_ID = 'G-NDLEE55Q3R'

// Only the real domain sends data: staging, *.vercel.app and `next dev` would skew the stats
const PROD_HOST = /^(www\.)?driving-kiev\.com\.ua$/

export function GoogleTags() {
  return (
    <Script id="google-tags" strategy="afterInteractive">
      {`if (${PROD_HOST}.test(location.hostname)) {
  (function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, 'script', 'dataLayer', '${GTM_ID}');

  var g = document.createElement('script');
  g.async = true;
  g.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
  document.head.appendChild(g);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', '${GA_ID}');
}`}
    </Script>
  )
}
