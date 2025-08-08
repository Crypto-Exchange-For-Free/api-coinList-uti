import { checkSchema } from "express-validator";

export const listTokenDataMiddleware = checkSchema({
    tokenList: {
        notEmpty: { errorMessage: { msg: "tokenList must not be empty" }},
        isArray: { errorMessage: { msg: "tokenList must be an array" }},
    }
})