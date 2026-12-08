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
