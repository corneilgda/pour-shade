const birthday = new Date("2025-01-30T00:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = birthday - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("countdown").innerHTML =
        `⏳ Encore ${days}j ${hours}h ${minutes}m ${seconds}s avant ton jour 💖`;
}, 1000);
