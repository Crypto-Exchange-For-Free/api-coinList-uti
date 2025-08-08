import { HttpStatusCode, PAGINATION_COUNT } from "@/common/constants";
import { ResponseCustom } from "@/common/interfaces/express";
import { NextFunction, Request } from "express";
import { toNumber } from "lodash";
import { queryCountToken, queryCurrencyNameList, queryTokenList } from "../service";

export async function getTokenList(req: Request, res: ResponseCustom, next: NextFunction) {
    try {
        const { page = 1, pageSize = PAGINATION_COUNT, search = "" } = req.query;
        const searchString = search.toString().trim();

        const currencyNames = await queryCurrencyNameList();
        const searchParams = [
            ...currencyNames
                .filter(currency => currency.name.toLowerCase().includes(searchString))
                .map(currency => currency.currencyId),
            searchString
        ];

        const tokens = await queryTokenList(toNumber(page), toNumber(pageSize), searchParams);
        const totalItemCount = await queryCountToken();
        const totalPageCount = Math.ceil(totalItemCount / toNumber(pageSize));

        return res.json({
            httpStatusCode: HttpStatusCode.OK,
            data: {
                tokens,
                page: toNumber(page),
                totalItemCount,
                totalPageCount,
            }
        })
    } catch (error) {
        next(error);
    }
}