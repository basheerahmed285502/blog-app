export const auth = (req, res, next) => {
    if (!req.session.isLoggedIn) {
        return res.redirect("/admins/login");
    }
    next();
};
