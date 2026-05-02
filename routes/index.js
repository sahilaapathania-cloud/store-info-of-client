var express = require('express');
var router = express.Router();
const userModel = require("./users");
const passport = require('passport');
const localStrategy = require("passport-local");

passport.use(new localStrategy(userModel.authenticate()));

router.get('/', function(req, res) {
  res.render('index', { title: 'Info' });
});

router.get('/profile', isLoggedIn, function(req, res) {
  res.render('profile', { user: req.user }); // pass user to view
});

router.post("/register", function(req, res) {
  var userdata = new userModel({
    username: req.body.username,
  });

  userModel.register(userdata, req.body.password, function(err, registeredUser) {
    if (err) {
      console.log(err);
      return res.redirect("/");
    }
    passport.authenticate("local")(req, res, function() {
      res.redirect('/profile');
    });
  });
});

router.post("/login", passport.authenticate("local", {
  successRedirect: "/profile",
  failureRedirect: "/"
}));

router.get('/logout', function(req, res, next) {
  // passport
  req.logout(function(err) {
    if (err) return next(err);
    res.redirect("/");
  });
});

function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect("/");
}

module.exports = router;
