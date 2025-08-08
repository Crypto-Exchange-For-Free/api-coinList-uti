import Ajv from "ajv";
import addFormats from "ajv-formats";

const tokenSocialSchema = {
    type: "object",
    properties: {
        url: { type: "string", format: "url" },
        socialType: { type: "string" },
    },
    required: [ "url", "socialType" ],
    additionalProperties: false,
}

const tokenSchema = {
    type: "object",
    properties: {
        currencyId: { type: "string" },
        title: { type: "string" },
        information: { type: "string" },
        officialWebsite: { type: "string", format: "url" },
        releaseDate: { type: "string", format: "date" },
        maximumSupply: { type: "number", minimum: 0 },
        createdAt: { type: "string", format: "iso-date-time" },
        updatedAt: { type: "string", format: "iso-date-time" },
        position: { type: "number" },
        blockchainType: { type: "string" },
        blockchainExplorerDisplay: { type: "string" },
        blockchainExplorerUrl: { type: "string", format: "url" },
        tokenSocials: {
            type: "array",
            items: tokenSocialSchema
        }
    },
    required: [
        "currencyId",
        "title",
        "officialWebsite",
        "releaseDate",
        "maximumSupply",
        "blockchainType",
        "blockchainExplorerDisplay",
        "blockchainExplorerUrl",
        "tokenSocials",
    ],
    additionalProperties: false,
}

const ajv = new Ajv({allErrors: true});
addFormats(ajv);

const validateTokenSchema = ajv.compile(tokenSchema);
export { validateTokenSchema };
