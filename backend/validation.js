function validateQuery(req, res, next) {
    const query = req.body.query;

    if (typeof query !== "string" || query.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Query must be a valid non-empty string"
        });
    }

    next();
}

module.exports = validateQuery;