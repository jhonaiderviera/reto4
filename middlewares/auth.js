const auth = (req, res, next) => {
    if (req.session && req.session.user) {
        return next();
    } else {
        return res.redirect('/login');
    }
};

// OJO: Aquí NO pongas { auth }. Tiene que ser solo auth.
module.exports = auth;