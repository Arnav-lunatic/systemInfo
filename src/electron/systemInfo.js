import os from "os";
import { statfs } from "fs/promises";

const osType = os.type();

async function getTotalDiskSpace() {
	try {
		if (
			osType !== "Linux" &&
			osType !== "Darwin" &&
			osType !== "Windows_NT"
		) {
			throw new Error(`Unsupported OS type: ${osType}`);
        }
        
        else if (osType === "Windows_NT") {
			const stats = await statfs("C://");
			const totalBytes = stats.bsize * stats.blocks;
			return { disk: "C://", storage: totalBytes };
		}

		const stats = await statfs("/");
		const totalBytes = stats.bsize * stats.blocks;
		return { disk: "/", storage: totalBytes };
	} catch (err) {
		console.error("Error getting disk space:", err);
		throw err;
	}
}

export async function getStaticStatistic() {
	return {
		hostname: os.hostname(),
		platform: os.type(),
		os: os.release(),
		totalRam: os.totalmem(),
		totalDiskSize: await getTotalDiskSpace(),
	};
}
