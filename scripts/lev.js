const version = "282ab0670ee8223e352adfe256f5803114ea333f" 
const serverUrl = `https://cdn.jsdelivr.net/gh/cod-ajs/lev@${version}`

let helpers = [
    "reactive",
    "scroll"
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