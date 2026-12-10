import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';

function getCookie(req, name) {
    const cookies = req.headers.cookie || '';
    const match = cookies.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
    return match ? decodeURIComponent(match.slice(name.length + 1)) : '';
}

export async function protectAdmin(req, res, next) {
    try {
        const authHeader = req.headers.authorization || '';
        const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
        const token = bearerToken || getCookie(req, 'progix_admin_session');
        if (!token) {
            return res.status(401).json({ success: false, message: 'Unauthorized: Token missing' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const admin = await AdminUser.findById(decoded.id).select('+tokenVersion');
        if (!admin || !admin.isActive || (admin.tokenVersion || 0) !== (decoded.tokenVersion || 0)) {
            return res.status(401).json({ success: false, message: 'Unauthorized: Admin inactive or not found' });
        }

        req.admin = admin;
        next();
    } catch {
        return res.status(401).json({ success: false, message: 'Unauthorized: Invalid or expired token' });
    }
}

export function restrictTo(...allowedRoles) {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.admin.role)) {
            return res.status(403).json({ success: false, message: 'Forbidden: Insufficient permissions' });
        }
        next();
    };
}
