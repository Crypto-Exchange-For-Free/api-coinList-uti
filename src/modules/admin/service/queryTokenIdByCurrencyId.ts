import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function queryTokenIdByCurrencyId(currencyId: string) {
    const token = await Tokens.findOne({
        where: { currencyId },
        select: { id: true }
    });
    return token && token.id;
}