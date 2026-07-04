function getDateKey(date) {
  return new Date(date).toISOString().slice(0, 10);
}

function getDates(offsets) {
  return offsets.map((offset) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + offset);
    return date;
  });
}

module.exports = { getDateKey, getDates };
