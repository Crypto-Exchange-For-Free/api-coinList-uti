import { NextFunction, Request } from "express";
import { queryTokenIdList } from "../service";
import { ResponseCustom } from "@/common/interfaces/express";
import { HttpStatusCode } from "@/common/constants";

export async function getTokenIdList(req: Request, res: ResponseCustom, next: NextFunction) {
    const idList = await queryTokenIdList();
    return res.json({
        httpStatusCode: HttpStatusCode.OK,
        data: idList.map((item) => item.currencyId)
    })
}