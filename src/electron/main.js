import { ipcMain } from "electron";
import { app, BrowserWindow } from "electron/main";
import path from "node:path";
import { runCommand } from "./commandRunner.js"
import { getStaticStatistic } from "./systemInfo.js";

const createWindow = () => {
	const win = new BrowserWindow({
		width: 1200,
		height: 900,
		webPreferences: {
			preload: path.join(app.getAppPath(), "/src/electron/preload.js"),
		},
	});

	win.loadFile("src/renderer/index.html");
};

ipcMain.handle("get-static-statistic", getStaticStatistic);

app.whenReady().then(() => {
	ipcMain.on("run-command", runCommand);

	createWindow();
	app.on("activate", () => {
		if (BrowserWindow.getAllWindows().length === 0) {
			createWindow();
		}
	});
});

app.on("window-all-closed", () => {
	if (process.platform !== "darwin") {
		app.quit();
	}
});
