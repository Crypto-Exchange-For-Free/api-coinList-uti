import { TokenSocial } from "@/databases/mysql/entities/coin_list/TokenSocial";
import { checkSchema } from "express-validator";

export const tokenDataMiddleware = checkSchema({
    currencyId: {
        notEmpty: { errorMessage: { msg: "currencyId must not be empty" }},
    },
    title: {
        notEmpty: { errorMessage: { msg: "title must not be empty" }},
    },
    officialWebsite: {
        notEmpty: { errorMessage: { msg: "officialWebsite must not be empty" }},
    },
    releaseDate: {
        notEmpty: { errorMessage: { msg: "releaseDate must not be empty" }},
        isISO8601: { errorMessage: { msg: "releaseDate must be a date" }}
    },
    maximumSupply: {
        notEmpty: { errorMessage: { msg: "maximumSupply must not be empty" }},
        isFloat: {
            options: { min: 0 },
            errorMessage: { msg: "maximumSupply must be a number" },
        },
    },
    createdAt: {
        notEmpty: { errorMessage: { msg: "releaseDate must not be empty" }},
        isISO8601: { errorMessage: { msg: "createdAt must be a date" }}
    },
    updatedAt: {
        notEmpty: { errorMessage: { msg: "releaseDate must not be empty" }},
        isISO8601: { errorMessage: { msg: "updatedAt must be a date" }}
    },
    position: {
        notEmpty: { errorMessage: { msg: "position must not be empty" }},
        isInt: {
            options: { min: 1 },
            errorMessage: { msg: "position must be a positive integer" }
        },
    },
    blockchainType: {
        notEmpty: { errorMessage: { msg: "blockchainType must not be empty" }},
    },
    blockchainExplorerDisplay: {
        notEmpty: { errorMessage: { msg: "blockchainExplorerDisplay must not be empty" }},
    },
    blockchainExplorerUrl: {
        notEmpty: { errorMessage: { msg: "blockchainExplorerUrl must not be empty" }},
    },
    tokenSocials: {
        isArray: { errorMessage: { msg: "tokenSocials must be an array" }},
    },
    "tokenSocials.*.url": {
        notEmpty: { errorMessage: { msg: "tokenSocial.url must not be empty" }},
    },
})