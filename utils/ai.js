export function calculatePremium(data, user) {

    let score = 0;

    score += data.temp * 0.1;
    score += data.rainfall * 0.05;
    score += data.aqi * 0.02;

    if (user.shift === "Night") score += 10;
    if (user.zone === "Safe") score -= 10;

    if (data.hour >= 18 && data.hour <= 23) score += 5;

    let premium = Math.max(30, Math.round(50 + score));

    return {
        premium,
        reasons: generateReason(data, user),
        prediction: predictRisk(data)
    };
}

function generateReason(d, user) {
    let reasons = [];

    if (d.temp > 42) reasons.push("High temperature risk");
    if (d.rainfall > 50) reasons.push("Heavy rainfall disruption");
    if (d.aqi > 300) reasons.push("Unhealthy AQI");

    if (user.shift === "Night") reasons.push("Night shift risk");
    if (user.zone === "Safe") reasons.push("Safe zone discount");

    return reasons;
}

function predictRisk(d) {
    let score = (d.temp + d.rainfall + d.aqi) / 3;

    if (score > 200) return "HIGH";
    if (score > 120) return "MEDIUM";
    return "LOW";
}