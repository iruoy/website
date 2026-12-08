// Trusted Types is enforced on this page (see _headers). The default policy
// lets through only our own copy of hls.js and the blob: worker it spawns.
if (window.trustedTypes) {
    trustedTypes.createPolicy("default", {
        createScriptURL(url) {
            const parsed = new URL(url, location.href);
            if (parsed.href === new URL("/ischgl/tv/hls.light.min.js", location.href).href
                || (parsed.protocol === "blob:" && parsed.origin === location.origin)) {
                return url;
            }
            return null;
        },
    });
}

const video = document.getElementById("video");
const src = video.dataset.src;

if (video.canPlayType("application/vnd.apple.mpegurl")) {
    video.src = src;
} else {
    // Only fetch hls.js for browsers without native HLS (e.g. Firefox).
    const script = document.createElement("script");
    script.src = "/ischgl/tv/hls.light.min.js";
    script.onload = function () {
        if (Hls.isSupported()) {
            const hls = new Hls();
            hls.loadSource(src);
            hls.attachMedia(video);
        }
    };
    document.head.appendChild(script);
}
