import { ResponseCustom } from "@/common/interfaces/express";
import { NextFunction, Request } from "express";
import { queryTokenByCurrencyId } from "../service";
import { HttpStatusCode } from "@/common/constants";
import BadRequestException from "@/common/exception/BadRequestException";
import I18nMessage from "@/common/i18n/I18n";
import { queryTokenSocialList } from "../service";

export async function getTokenDetailByCurrencyId(req: Request, res: ResponseCustom, next: NextFunction) {
    try {
        const { currencyId } = req.params;
        const token = await queryTokenByCurrencyId(currencyId);

        if (!token) throw new BadRequestException({
            errorCode: I18nMessage.badRequest,
            errorMessage: "token not found"
        });

        const tokenSocials = await queryTokenSocialList(token.id);

        return res.json({
            httpStatusCode: HttpStatusCode.OK,
            data: {
                ...token,
                tokenSocials,
            },
        })
    } catch (error) {
        next(error)
    }
}