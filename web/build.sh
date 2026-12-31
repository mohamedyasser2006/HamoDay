set -e
mkdir -p public
awk 1 src/* > public/index.html
cp -r android/assets/gym public/
cp web/manifest.webmanifest web/sw.js web/shim.js web/*.png public/
TAGS='<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script><script src="/shim.js"></script><link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/icon-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><script>if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js")</script>'
sed -i "0,/<\/head>/s##${TAGS}</head>#" public/index.html
