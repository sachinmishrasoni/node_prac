const errorMiddleware = (err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || "Server Error...!!!";
    const extraDetail = err.extraDetail || "Some error from server.";

    return res.status(status).json({ message, extraDetail })
}

module.exports = errorMiddleware;