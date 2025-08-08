import { HttpStatusCode } from "@/common/constants";
import BadRequestException from "@/common/exception/BadRequestException";
import I18nMessage from "@/common/i18n/I18n";
import { ResponseCustom } from "@/common/interfaces/express";
import { NextFunction, Request } from "express";
import { validationResult } from "express-validator";
import { insertToken, offsetTokenPosition, queryCountToken, queryCurrencyId, queryTokenIdByCurrencyId } from "../service";
import { queryTokenIdListByPosition } from "../service/queryTokenListByPosition";
import { insertTokenSocial } from "../service/insertTokenSocial";
import { TokenSocial } from "@/databases/mysql/entities/coin_list/TokenSocial";

export async function createToken(req: Request, res: ResponseCustom, next: NextFunction) {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) throw new BadRequestException(errors.array());

        const token = req.body;
        const { currencyId } = token;

        const dbCurrency = await queryCurrencyId(currencyId);
        if (!dbCurrency) throw new BadRequestException({
            errorCode: I18nMessage.badRequest,
            errorMessage: "currencyId not found",
        });

        const dbToken = await queryTokenIdByCurrencyId(currencyId);
        if (dbToken) throw new BadRequestException({
            errorCode: I18nMessage.badRequest,
            errorMessage: "tokenId duplicated",
        })
        const totalItemCount = await queryCountToken();

        if (token.position <= totalItemCount) {
            const dbTokens = await queryTokenIdListByPosition(token.position, totalItemCount);
            await Promise.all(dbTokens.map(async ({id, position}) => {
                await offsetTokenPosition(id, position + 1);
            }))
        } else token.position = totalItemCount + 1;

        const createdToken = await insertToken(token);
        const tokenSocials: TokenSocial[] = token.tokenSocials.map((tokenSocial) => {
            return {
                ...tokenSocial,
                tokenId: createdToken.id
            }
        })
        console.log(tokenSocials);
        await insertTokenSocial(tokenSocials);

        return res.json({
            httpStatusCode: HttpStatusCode.CREATED,
        })
    } catch (error) {
        next(error);
    }
}