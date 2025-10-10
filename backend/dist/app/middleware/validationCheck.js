export const validationCheck = (Schema) => {
    return async (req, res, next) => {
        req.body = await Schema.parseAsync(req.body);
        next();
    };
};
//# sourceMappingURL=validationCheck.js.map