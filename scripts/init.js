const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname)
const base = new URL("..", import.meta.url).href.replace(/\/$/, "")

/* alert vsMode */
const vsMode = document.querySelector("#vsMode")
vsMode.textContent = isLocal ? "LOCAL" : "REMOTE"
vsMode.classList.add(isLocal ? "vsMode-local" : "vsMode-remote")

const controls = {
    scroll: base + "/scripts/controls/scroll.js"
}

const resolvePaths = async (obj) => {
    await Promise.all(Object.entries(obj).map(async ([key, value]) => obj[key] = await import(value)))
}

await resolvePaths(controls)
console.log(controls)

const init = async () => {
    const lev = await import(base + "/scripts/lev.js").then(module => module.init())
    console.log(lev)
}

init()