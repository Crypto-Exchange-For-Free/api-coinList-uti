import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens"

export async function queryTokenById(id: string) {
    return await Tokens.findOne({
        where: { id }
    })
}