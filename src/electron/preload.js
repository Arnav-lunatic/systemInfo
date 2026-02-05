const { contextBridge, ipcRenderer } = require("electron/renderer");

contextBridge.exposeInMainWorld("versions", {
	node: () => process.versions.node,
	chrome: () => process.versions.chrome,
	electron: () => process.versions.electron,
});

contextBridge.exposeInMainWorld("commands", {
	runCommand: (command) => ipcRenderer.send("run-command", command),
});

contextBridge.exposeInMainWorld("statistics", {
	getStaticStatistic: () => ipcRenderer.invoke("get-static-statistic")
})