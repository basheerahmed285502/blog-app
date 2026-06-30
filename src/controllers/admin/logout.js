export const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error("Error destroying session", err);
            return res.status(500).send("Internal server error");
        }
        else {
            res.redirect("/admins/login");
        }
    });
};
