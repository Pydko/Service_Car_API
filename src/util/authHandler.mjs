export const ownerHandler = async (req, res, next) => {
    try {
        const { userType } = req.user;
        if (userType !== "OWNER") {
            const error = new Error("Access denied. Only OWNER role can perform this action.");
            error.statusCode = 403;
            throw error;
        }
        next();
    } catch (err) {
        next(err);
    }
};

export const mechanicHandler = async (req, res, next) => {
    try {
        const { userType } = req.user;
        if (userType !== "MECHANIC") {
            const error = new Error("Access denied. Only MECHANIC role can perform this action.");
            error.statusCode = 403;
            throw error;
        }
        next();
    } catch (err) {
        next(err);
    }
};

export const adminHandler = async (req, res, next) => {
    try {
        const { userType } = req.user;
        if (userType !== "ADMIN") {
            const error = new Error("Access denied. Only ADMIN role can perform this action.");
            error.statusCode = 403;
            throw error;
        }
        next();
    } catch (err) {
        next(err);
    }
};
