export async function getLiveData() {
    return {
        temp: 40 + Math.random() * 6,
        rainfall: Math.random() * 80,
        aqi: 150 + Math.random() * 250,
        downtime: Math.random() * 3,
        curfew: Math.random() > 0.85,
        hour: new Date().getHours()
    };
}