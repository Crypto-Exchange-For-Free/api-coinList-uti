import { HttpStatusCode } from "@/common/constants";
import BadRequestException from "@/common/exception/BadRequestException";
import I18nMessage from "@/common/i18n/I18n";
import { ResponseCustom } from "@/common/interfaces/express";
import { NextFunction, Request } from "express";
import { offsetTokenPosition, queryCountToken, queryTokenById, queryTokenSocialList, removeTokenById } from "../service";
import { queryTokenIdListByPosition } from "../service/queryTokenListByPosition";
import { removeTokenSocialById } from "../service/removeTokenSocialById";

export async function deleteTokenById(req: Request, res: ResponseCustom, next: NextFunction) {
    try {
        const { id } = req.params;

        const dbToken = await queryTokenById(id);
        if (!dbToken) throw new BadRequestException({
            errorCode: I18nMessage.badRequest,
            errorMessage: "token not found"
        });

        const tokenSocials = await queryTokenSocialList(id);
        await Promise.all(tokenSocials.map(async (tokenSocial) => {
            await removeTokenSocialById(tokenSocial.id);
        }));

        const position = dbToken.position;
        await removeTokenById(id);

        const totalItemCount = await queryCountToken();
        const dbTokens = await queryTokenIdListByPosition(position, totalItemCount + 1);
        await Promise.all(dbTokens.map(async ({id, position}) => {
            await offsetTokenPosition(id, position - 1);
        }));

        return res.json({ httpStatusCode: HttpStatusCode.OK })
    } catch (error) {
        next(error);
    }
}