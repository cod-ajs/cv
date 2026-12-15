const levelVersion = "ab527cb8a887fcc81bc1946b23739d3e06b6288e"
const serverUrl = `https://cdn.jsdelivr.net/gh/cod-ajs/lev@${levelVersion}`

let helpers = [
    "reactive",
]

export const init = async () => {
    let loader = serverUrl + "/core/loader.js"
    loader = await import(loader)

    const helper = await loader.get({ mode: "helper", items: helpers })

    if (helper.error) console.error(helper.error)

    return {
        helper: helper.imported
    }
}