import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function queryTokenByCurrencyId(id: string) {
    return await Tokens.findOne({
        where: { currencyId: id }
    });
}