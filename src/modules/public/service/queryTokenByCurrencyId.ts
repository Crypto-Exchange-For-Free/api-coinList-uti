import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function queryTokenByCurrencyId(currencyId: string) {
    const token = await Tokens.findOne({
        where: { currencyId }
    })
    return token;
}