import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function queryTokenIdList() {
    return await Tokens.find({
        select: { currencyId: true }
    })
}