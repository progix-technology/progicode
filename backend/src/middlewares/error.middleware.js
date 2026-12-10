export function errorHandler(err, _req, res, _next) {
    console.error('[API Error]:', err.stack || err.message);
    const statusCode = err.statusCode || err.status || (err.name === 'ValidationError' ? 400 : 500);
    const safeMessage = process.env.NODE_ENV === 'production' && statusCode >= 500
        ? 'Internal server error'
        : err.message || 'Request failed';
    res.status(statusCode).json({
        success: false,
        message: safeMessage,
    });
}
