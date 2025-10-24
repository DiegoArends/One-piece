const express = require('express');
const router = express.Router();
const { getDailyUserFruit, getAllUserFruits } = require('./controllers');

module.exports = (dbInstance) => {
    router.get('/daily', getDailyUserFruit(dbInstance));
    router.get('/', getAllUserFruits(dbInstance));
    return router;
};
