import type { MetadataRoute } from "next";
import { games } from "@/data/games";

const baseUrl = "https://flexoragames.com";

export default function sitemap(): MetadataRoute.Sitemap {
	const staticRoutes = ["", "/games", "/about", "/contact", "/privacy", "/terms"].map((path) => ({
		url: `${baseUrl}${path}`,
		lastModified: new Date(),
		changeFrequency: "weekly" as const,
		priority: path === "" ? 1 : 0.7,
	}));

	const gameRoutes = games.map((game) => ({
		url: `${baseUrl}/games/${game.slug}`,
		lastModified: new Date(),
		changeFrequency: "weekly" as const,
		priority: 0.9,
	}));

	return [...staticRoutes, ...gameRoutes];
}
