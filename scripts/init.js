const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname)
const base = isLocal ? window.location.origin : window.location.origin + "/cv"
console.log(isLocal, base)

/* alert vsMode */
const vsMode = document.querySelector("#vsMode")
vsMode.textContent = isLocal ? "LOCAL" : "REMOTE"
vsMode.classList.add(isLocal ? "vsMode-local" : "vsMode-remote")
