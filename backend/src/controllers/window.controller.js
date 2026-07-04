const { getOptimalWindow } = require('../services/window.service');

module.exports = async function windowController(req, res, next) {
  try {
    const hours = Number(req.query.hours);

    if (!Number.isInteger(hours) || hours < 1 || hours > 6) {
      return res.status(400).json({ error: 'Parametr hours musi być liczbą całkowitą od 1 do 6.' });
    }

    const bestWindow = await getOptimalWindow(hours);

    if (!bestWindow) {
      return res.status(400).json({ error: 'Za mało danych do wyznaczenia okna.' });
    }

    return res.json({
      hours,
      start: bestWindow.start,
      end: bestWindow.end,
      averageCleanPercent: bestWindow.averageCleanPercent,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Nie udało się wyznaczyć optymalnego okna ładowania.' });
  }
};
