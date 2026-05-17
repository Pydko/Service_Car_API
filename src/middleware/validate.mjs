export const validate = (schema) => (req, res, next) => {
    try {
        schema.parse(req.body); 
        next(); 
    } catch (err) {
        const errorMessages = err.errors.map((e) => e.message).join(", ");
        const error = new Error(`Validation Error: ${errorMessages}`);
        error.statusCode = 400; 
        next(error); 
    }
};