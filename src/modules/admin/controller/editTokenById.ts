import { HttpStatusCode } from "@/common/constants";
import BadRequestException from "@/common/exception/BadRequestException";
import I18nMessage from "@/common/i18n/I18n";
import { ResponseCustom } from "@/common/interfaces/express";
import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";
import { NextFunction, Request } from "express";
import { validationResult } from "express-validator";
import { keyBy, max, min, omit } from "lodash";
import { alterTokenById, offsetTokenPosition, queryCountToken, queryCurrencyId, queryTokenByCurrencyId, queryTokenById, queryTokenIdListByPosition, queryTokenSocialList } from "../service";
import { alterTokenSocialById } from "../service/alterTokenSocialById";
import { insertTokenSocial } from "../service/insertTokenSocial";
import { removeTokenSocialById } from "../service/removeTokenSocialById";

export async function editTokenById(req: Request, res: ResponseCustom, next: NextFunction) {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) throw new BadRequestException(errors.array());

        const { id } = req.params;
        const token = omit(req.body, 'tokenSocials');
        const tokenSocials = req.body.tokenSocials ?? [];

        const currencyId = await queryCurrencyId(token.currencyId);
        if (!currencyId) throw new BadRequestException({
            errorCode: I18nMessage.badRequest,
            errorMessage: "currencyId not found"
        })

        const duplicateToken = await queryTokenByCurrencyId(token.currencyId);
        if (duplicateToken && duplicateToken.id != id) throw new BadRequestException({
            errorCode: I18nMessage.badRequest,
            errorMessage: "currencyId duplicated"
        });

        const dbToken = await queryTokenById(id);
        if (!dbToken) throw new BadRequestException({
            errorCode: I18nMessage.badRequest,
            errorMessage: "token not found"
        });

        const dbTokenSocials = keyBy(await queryTokenSocialList(token.id), 'id');
        await Promise.all(tokenSocials.map(async (tokenSocial) => {
            const dbTokenSocial = dbTokenSocials[tokenSocial.id];
            if (dbTokenSocial) {
                await alterTokenSocialById({
                    ...tokenSocial,
                    tokenId: token.id,
                });
                delete dbTokenSocials[tokenSocial.id];
            }
            else await insertTokenSocial({
                ...tokenSocial,
                tokenId: token.id
            });
        }));
        await Promise.all(Object.entries(dbTokenSocials).map(async ([key]) => {
            await removeTokenSocialById(key)
        }))

        const oldPosition = dbToken.position;
        const { position: newPosition } = token;
        let from = min([oldPosition, newPosition]);
        let to = max([oldPosition, newPosition]);
        let offsetValue = 0;
        if (oldPosition !== newPosition) {
            if (oldPosition === from) { offsetValue = -1; from = from + 1; }
            else { offsetValue = 1; to = to - 1; }
            const dbTokens = await queryTokenIdListByPosition(from, to);
            await Promise.all(dbTokens.map(async ({id, position}) => {
                await offsetTokenPosition(id, position + offsetValue);
            }))
        }

        const countToken = await queryCountToken();
        token.position = min([token.position, countToken]);
        await alterTokenById(omit(token, 'tokenSocials') as Tokens);
        return res.json({ httpStatusCode: HttpStatusCode.OK })
    } catch (error) {
        next(error);
    }
}