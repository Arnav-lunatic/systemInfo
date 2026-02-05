function bytesToGB(bytes) {
  return (bytes / 1024 ** 3).toFixed(2);
}

// Update version information
document.getElementById("electron-version").textContent =
	window.versions.electron();
document.getElementById("chrome-version").textContent =
	window.versions.chrome();
document.getElementById("node-version").textContent = window.versions.node();

// Button actions
const powerBtn = document.getElementById("power-btn");
const restartBtn = document.getElementById("restart-btn");
const logoutBtn = document.getElementById("logout-btn");
const updateBtn = document.getElementById("update-btn");

const runCommand = (command) => {
	window.commands.runCommand(command);
};

powerBtn?.addEventListener("click", () => {
	runCommand("poweroff");
});

restartBtn?.addEventListener("click", () => {
	runCommand("reboot");
});

logoutBtn?.addEventListener("click", () => {
	runCommand("logout");
});

// updateBtn?.addEventListener('click', () => {
// 	runCommand('update')
// });

document.addEventListener("DOMContentLoaded", async () => {
	
	const static_statistic_data = await window.statistics.getStaticStatistic();

	document.getElementById("hostname").innerText = "Welcome " + static_statistic_data.hostname;

	document.getElementById("total-mem").innerText = bytesToGB(static_statistic_data.totalRam)

	document.getElementById("disk-name").innerText = static_statistic_data.totalDiskSize.disk

	document.getElementById("platform").innerText = static_statistic_data.platform

	document.getElementById("os-version").innerText = static_statistic_data.os

	const totalDiskSizeBytes = await static_statistic_data.totalDiskSize.storage;

	document.getElementById("total-disk-size").innerText = bytesToGB(totalDiskSizeBytes) + " GB"
});
