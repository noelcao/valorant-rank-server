import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const API_KEY = "HDEV-b26c272e-d87d-4975-bd95-83bf87c9fdbb";

app.get("/rank", async (req, res) => {
	const riotId = req.query.riotId;

	if (!riotId || !riotId.includes("#")) {
		return res.json({ success: false, error: "Invalid Riot ID" });
	}

	const [name, tag] = riotId.split("#");

	try {
		const response = await fetch(
			`https://api.henrikdev.xyz/valorant/v1/mmr/ap/${name}/${tag}`,
			{ headers: { Authorization: API_KEY } }
		);

		const data = await response.json();

		if (!data.data || !data.data.currenttierpatched) {
			return res.json({ success: false, error: "No rank data" });
		}

		res.json({
			success: true,
			rank: data.data.currenttierpatched
		});

	} catch {
		res.json({ success: false, error: "API error" });
	}
});

app.listen(3000, () => {
	console.log("Server running on port 3000");
});
