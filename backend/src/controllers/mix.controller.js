const express = require('express');
const router = express.Router();
const { getThreeDayMix } = require('../services/mix.service');

router.get('/', async (req, res) => {
  console.log('mix controller hit');
  try {
    const days = await getThreeDayMix();
    res.json({ days });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Nie udało się pobrać miksu energetycznego.' });
  }
});

module.exports = router;