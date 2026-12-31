async function loadCosplayCollage() {
    try {
        const response = await fetch("crafts.html");

        if (!response.ok) {
            throw new Error("Could not load crafts.html");
        }

        const html = await response.text();
        const page = new DOMParser().parseFromString(html, "text/html");

        const images = Array.from(
            page.querySelectorAll(".cosplay-gallery img")
        ).slice(0, 4);

        const collage = document.getElementById("cosplay-collage");

        collage.dataset.count = images.length;

        images.forEach(image => {
            const thumbnail = document.createElement("img");

            thumbnail.src = new URL(
                image.getAttribute("src"),
                response.url
            ).href;

            thumbnail.alt = image.alt;

            collage.appendChild(thumbnail);
        });

        console.log("Cosplay images found:", images.length);

    } catch (error) {
        console.error("Collage error:", error);
    }
}

loadCosplayCollage();