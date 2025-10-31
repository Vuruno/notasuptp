const express = require('express');
const router = express.Router();
const passport = require('passport');
const { isLoggedIn } = require('../settings/isAuth');
const User = require('../models/User');

require('../settings/auth');

router.get('/signincourse:url', (req, res, next) => {
    req.session.returnTo = `/account/course${req.params.url}`
    res.redirect('/auth/google')
})

router.get('/google',
    passport.authenticate('google', { scope: ['email', 'profile'] }
    ));

router.get('/google/callback',
  passport.authenticate('google', {
    successRedirect: '/',
    failureRedirect: '/welcome',
    failureFlash: true,
    successFlash: 'Successfully logged in!'
  })
);

router.get('/logout', function (req, res, next) {
    req.logout(function (err) {
        if (err) { return next(err); }
        res.redirect('/');
    });
});

router.get('/delete', async function (req, res) {
    //delete user document
    await User.deleteOne({_id: req.user._id})
    req.logout();
    req.session.destroy();

    res.redirect('/welcome:logout');
});


module.exports = router;