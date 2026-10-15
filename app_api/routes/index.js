const express = require('express');
const router = express.Router();

const authenticationController = require('../controllers/authentication');

const tripsController = require('../controllers/trips');

const { expressjwt: jwt } = require('express-jwt');

const auth = jwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256']
});


router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(auth, tripsController.tripsAddTrip);

router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(auth, tripsController.tripsUpdateTrip)
    .delete(auth, tripsController.tripsDeleteTrip);

//disable public admin registration after initial setup
// router.post('/register', authenticationController.register);
router.post('/login', authenticationController.login);

module.exports = router;