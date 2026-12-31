let startTime = sessionStorage.getItem("blossomStart");

if (startTime === null) {
    startTime = Date.now();
    sessionStorage.setItem("blossomStart", startTime);
}

const elapsed = (Date.now() - Number(startTime)) / 1000;

document.querySelectorAll(".blossoms span").forEach(petal => {

    const speed = parseFloat(
        petal.style.getPropertyValue("--speed")
    );

    const delay = parseFloat(
        petal.style.getPropertyValue("--delay")
    );

    const offset = (elapsed - delay) % speed;

    petal.style.animationDelay = `-${offset}s`;
});