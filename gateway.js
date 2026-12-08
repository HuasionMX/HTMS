"use strict";

async function connect() {
    const status = document.getElementById("status");

    try {
        const route = location.hash.slice(1) || "/forgot-password";

        const allowed =
            route === "/forgot-password" ||
            /^\/reset-password\/[A-Za-z0-9_-]{43}$/.test(route) ||
            /^\/activate\/[A-Za-z0-9_-]{43}$/.test(route);

        if (!allowed) {
            throw new Error("Invalid route");
        }

        const response = await fetch("./tunnel.json", {
            cache: "no-store",
            credentials: "omit",
            redirect: "error"
        });

        if (!response.ok) {
            throw new Error("Gateway unavailable");
        }

        const config = await response.json();

        if (config.enabled !== true) {
            throw new Error("Gateway disabled");
        }

        if (
            typeof config.url !== "string" ||
            !/^https:\/\/[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.trycloudflare\.com$/.test(config.url)
        ) {
            throw new Error("Invalid tunnel");
        }

        location.replace(config.url + route);

    } catch {
        status.textContent =
            "El servicio no esta disponible o el enlace no es valido. Contacta a IT.";
    }
}

connect();
