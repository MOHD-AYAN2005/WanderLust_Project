const User = require("../models/user.js");

module.exports.renderSignupform = (req, res) => {
    res.render("users/signup.ejs");
};
module.exports.signup = async(req, res, next) => {
    try{
       let {username, email, password} = req.body;
    const newUser = new User({username, email});
    const registereduser = await User.register(newUser, password);
    console.log(registereduser);
    req.login(registereduser, (err) => {
        if(err){
            return next(err);
        }
        req.flash("success", "Welcome to WanderLust!");
    res.redirect("/listings");
    })
    } catch(e) {
        req.flash("error", e.mesaage)
        return res.redirect("/signup");
    }
  };
  module.exports.renderLoginform = (req, res) => {
    res.render("users/login.ejs");
};
module.exports.login = async(req, res) => {
    req.flash("success", "Welcome back to WanderLust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if(err){
            return next(err);
        }
        req.flash("success", "You are logged out!");
        res.redirect("/listings");
    })
};