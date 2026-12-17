const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname)
const base = new URL("..", import.meta.url).href.replace(/\/$/, "")

const control = {
    local: base + "/scripts/controls/local.js",
    scroll: base + "/scripts/controls/scroll.js"
}

const resolveObject = async (obj) => {
    await Promise.all(Object.entries(obj).map(async ([key, value]) => obj[key] = await import(value)))
}


const init = async () => {
    /* resolves */
    const [lev, _] = await Promise.all([
        import(base + "/scripts/lev.js").then(module => module.init()),
        resolveObject(control)
    ])

    /* alert local mode */
    isLocal && control.local.alert()


}

init()