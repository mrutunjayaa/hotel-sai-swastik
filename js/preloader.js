(function () {
    "use strict";

    var preloader = document.getElementById("preloader");
    if (!preloader) {
        return;
    }

    var hidden = false;
    function hidePreloader() {
        if (hidden) {
            return;
        }
        hidden = true;
        preloader.classList.add("hide");
    }

    if (document.readyState === "complete") {
        window.setTimeout(hidePreloader, 500);
    } else {
        window.addEventListener("load", function () {
            window.setTimeout(hidePreloader, 500);
        });
    }

    // Fallback so slow external embeds never leave the preloader visible indefinitely
    window.setTimeout(hidePreloader, 3500);
}());
