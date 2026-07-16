export default function notFoundHandler(req, res, next){
    const err = {
            message: `Route '${req.originalUrl}' not found`,
            status: 404
        }
    next(err);
}
