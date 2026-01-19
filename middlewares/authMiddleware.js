const jwt = require('jsonwebtoken');
const authMiddleware = (req, res, next) => {
    const authToken = req.headers.authorization;
    try {
        if (!authToken || !authToken.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, message: "Unauthorized : Token missing" })
        }
        const token = authToken.split(" ")[1];
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.user = {
            id: decode.id,
            email: decode.email
        }
        next();
    }
    catch (e) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized: Invalid or expired token"
        });
    }
}
module.exports = authMiddleware