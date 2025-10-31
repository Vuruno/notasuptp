const passport = require('passport')
const GoogleStrategy = require('passport-google-oauth2').Strategy;
const User = require('../models/User');
const mongoose = require('mongoose');
const findOrCreate = require("mongoose-findorcreate");
require('dotenv').config()


passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACKURL,
  passReqToCallback: true
},
  function (request, accessToken, refreshToken, profile, done) {
    User.findOrCreate({ googleId: profile.id, picture: profile.picture, name: profile.name, email: profile.email, enrolled: [] }, function (err, user) {
      return done(err, user);
    });
  }
));

passport.serializeUser(function (user, done) {
  done(null, user._id);
});

passport.deserializeUser(function (id, done) {
  User.findById(id, function (err, user) {
    done(err, user);
  });
});