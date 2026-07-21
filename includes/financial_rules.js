// Macro para calcular el Spread de Tasas de Interés


function calculate_spread(sura_rate, market_rate) {
 return `(${market_rate} - ${sura_rate})`;
}


// Macro para alertar si un retiro supera el umbral de alerta analítica
function is_anomaly_outflow(amount, avg_historic, stddev_historic) {
 return `CASE WHEN ${amount} > (${avg_historic} + (2 * ${stddev_historic})) THEN TRUE ELSE
FALSE END`;
}
module.exports = { calculate_spread, is_anomaly_outflow };