import { getLiveData } from "../utils/data.js";
import { calculatePremium } from "../utils/ai.js";
import { calculatePayout, getTriggers } from "../utils/policy.js";

export default async function handler(req, res) {

    global.users = global.users || [];

    const path = req.url.split("?")[0];

    // ---------------- REGISTER ----------------
    if (path === "/api/register" && req.method === "POST") {

        let body = await new Promise(resolve => {
            let data = "";
            req.on("data", chunk => data += chunk);
            req.on("end", () => resolve(JSON.parse(data)));
        });

        let user = {
            id: global.users.length + 1,
            name: body.name,
            income: Number(body.income),
            shift: body.shift,
            zone: body.zone
        };

        global.users.push(user);

        return res.json({
            message: "Policy Activated Successfully",
            user
        });
    }

    // ---------------- PREMIUM ----------------
    if (path.startsWith("/api/premium")) {
        let id = path.split("/").pop();
        let user = global.users.find(u => u.id == id);

        if (!user) {
            return res.json({ error: "User not found. Please register first." });
        }

        let data = await getLiveData();
        let result = calculatePremium(data, user);

        return res.json({
            premium: result.premium,
            reasons: result.reasons,
            nextWeekRisk: result.prediction,
            insight: "Explainable AI + predictive pricing"
        });
    }

    // ---------------- CLAIM ----------------
    if (path.startsWith("/api/claim")) {
        let id = path.split("/").pop();
        let user = global.users.find(u => u.id == id);

        if (!user) {
            return res.json({ error: "User not found. Please register first." });
        }

        let d = await getLiveData();
        let triggers = getTriggers(d);
        let payout = calculatePayout(user.income, triggers.length);

        return res.json({
            triggers,
            payout,
            message: "Zero-touch claim processed successfully"
        });
    }

    res.status(404).send("Not found");
}