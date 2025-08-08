import { HttpStatusCode } from "@/common/constants";
import BadRequestException from "@/common/exception/BadRequestException";
import { ResponseCustom } from "@/common/interfaces/express";
import { NextFunction, Request } from "express";
import {  validationResult } from "express-validator";
import { insertOrAlterTokens, insertToken, queryCountToken, queryCurrencyId, queryTokenIdByCurrencyId } from "../service";
import { TokenDetailActionMessage, TokenDetailActionMessageType } from "@/common/types/CoinDetailActionMessage";
import { validateTokenSchema } from "@/common/helpers/validateCTpkenDetailSchema";
import { createToken } from "./createToken";
import { insertTokenSocial } from "../service/insertTokenSocial";

export async function createListToken(req: Request, res: ResponseCustom, next: NextFunction) {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) throw new BadRequestException(errors.array());

        const tokenCount = await queryCountToken();
        const currentDate = new Date();
        const { tokenList } = req.body;
        const actionMessages: TokenDetailActionMessage[] = [];
        const updateTokens: any[] = [];
        const createTokens: any[] = [];

        await Promise.all(await tokenList.map(async (token: any, index) => {
            const tokenMessages: string[] = [];

            const isValid = validateTokenSchema(token);
            if (!isValid) {
                validateTokenSchema.errors?.forEach((error) => {
                    tokenMessages.push(
                        (error.instancePath.length ? `'${error.instancePath}': ` : '') + error.message
                    );
                })
            }

            const checkCurrencyId = await queryCurrencyId(token.currencyId?.toString());
            if (!checkCurrencyId) {
                tokenMessages.push(`'${token.currencyId}' not found`)
            }

            if (tokenMessages.length) {
                actionMessages.push({
                    row: index,
                    type: TokenDetailActionMessageType.error,
                    messages: tokenMessages
                })
            }
            else {
                const checkToken = await queryTokenIdByCurrencyId(token.currencyId);
                if (checkToken) {
                    updateTokens.push({
                        ...token,
                        id: checkToken,
                        updatedAt: currentDate,
                    })
                    actionMessages.push({
                        row: index,
                        type: TokenDetailActionMessageType.updated,
                        messages: [`${token.currencyId} duplicated, update only the token data instead`]
                    })
                } else {
                    createTokens.push({
                        ...token,
                        createdAt: currentDate,
                        updatedAt: currentDate,
                        position: tokenCount + createTokens.length + 1,
                    })
                    actionMessages.push({
                        row: index,
                        type: TokenDetailActionMessageType.created,
                        messages: []
                    })
                }
            }
        }));

        await insertOrAlterTokens([...updateTokens, ...createTokens]);
        // const createdTokenIds = (await insertOrAlterTokens(createTokens)).generatedMaps.map((item) => item.id);
        const createTokenSocials: any[] = [];
        await Promise.all(createTokens.map(async (token) => {
            const tokenId = await queryTokenIdByCurrencyId(token.currencyId);
            token.tokenSocials.forEach((social) => createTokenSocials.push({
                ...social,
                tokenId,
            }))
        }));

        await insertTokenSocial(createTokenSocials);

        return res.json({
            httpStatusCode: HttpStatusCode.OK,
            data: {
                messages: actionMessages,
            }
        })
    } catch(error) {
        next(error);
    }
}