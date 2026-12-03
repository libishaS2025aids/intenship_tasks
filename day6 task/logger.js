const logger = (req, res, next) => {
    console.log("METHOD:", req.method);
    console.log("URL:", req.url);
    console.log("ORIGINAL URL:", req.originalUrl);
    next();
};

module.exports = logger;