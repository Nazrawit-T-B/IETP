export const unknownEndpoint = (request, response) => {
    response.status(404).json({ error: 'unknown endpoint' });
};

export const errorHandler = (error, request, response, next) => {
    console.error(error);
    if (response.headersSent) return next(error);

    const status = error.status || 500;
    response.status(status).json({
        error: status < 500 ? error.message : 'internal server error'
    });
};