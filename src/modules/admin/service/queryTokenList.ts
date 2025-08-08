import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";
import { In } from "typeorm";

export async function queryTokenList(page: number, pageSize: number, searchParams: string[]) {
    const [tokens] = await Tokens.findAndCount({
        where: {
            currencyId: In(searchParams),
        },
        order: { position: "ASC" },
        skip: pageSize * (page - 1),
        take: pageSize,
    });
    return tokens;
}