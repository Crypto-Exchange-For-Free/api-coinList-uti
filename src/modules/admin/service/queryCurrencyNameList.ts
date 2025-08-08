import { Currencies } from "@/databases/mysql/entities/peatio/Currencies";

export async function queryCurrencyNameList() {
    const data = await Currencies.findAndCount({
        select: ['currencyId', 'name'],
    });
    return data[0];
}