export const alert = (isLocal) => {
    if (isLocal) {
        const modeBox = document.body.appendChild(document.createElement("div"))
        modeBox.textContent = "Dev mode"
        modeBox.className = "alertBox fixed z2 FCenter"
    }
    console.info(`project: ${isLocal ? "LOCAL" : "REMOTE"} mode`)
}