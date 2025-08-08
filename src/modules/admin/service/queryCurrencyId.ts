import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";
import { Currencies } from "@/databases/mysql/entities/peatio/Currencies";

export async function queryCurrencyId(currencyId: string) {
    const currency = await Currencies.findOne({
        where: { currencyId },
        select: { currencyId: true },
    });
    return currency && currency.currencyId;
}