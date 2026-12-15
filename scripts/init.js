const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname)
const base = new URL("..", import.meta.url).href.replace(/\/$/, "")

/* alert vsMode */
const vsMode = document.querySelector("#vsMode")
vsMode.textContent = isLocal ? "LOCAL" : "REMOTE"
vsMode.classList.add(isLocal ? "vsMode-local" : "vsMode-remote")

const init = async () => {
    const lev = await import(base + "/scripts/lev.js").then(module => module.init())
    console.log(lev)
}

init()