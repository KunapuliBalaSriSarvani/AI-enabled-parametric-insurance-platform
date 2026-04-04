export function calculatePayout(income, triggers) {
    let base = 0.6 * income;
    let multiplier = triggers > 2 ? 1.2 : 1;
    return Math.round(base * triggers * multiplier);
}

export function getTriggers(d) {
    let t = [];

    if (d.rainfall > 60) t.push("Heavy Rain");
    if (d.temp > 45) t.push("Extreme Heat");
    if (d.aqi > 350) t.push("Severe AQI");
    if (d.downtime > 2) t.push("App Outage");
    if (d.curfew) t.push("Curfew");

    return t;
}