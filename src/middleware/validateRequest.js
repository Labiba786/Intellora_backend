const validateRequest = (schema) => {
    return (req, res, next) => {
        const options = {
            abortEarly: false, // include all errors
            allowUnknown: true, // ignore unknown props
            stripUnknown: true // remove unknown props
        };

        const data = {
            body: req.body,
            query: req.query,
            params: req.params
        };

        const { error } = schema.validate(data, options);
        
        if (error) {
            const errorMessage = error.details
                .map(detail => detail.message)
                .join(', ');

            return res.status(400).json({
                status: 'error',
                message: errorMessage
            });
        }

        next();
    };
};

module.exports = validateRequest;