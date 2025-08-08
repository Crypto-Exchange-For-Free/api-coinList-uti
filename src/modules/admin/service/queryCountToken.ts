import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function queryCountToken() {
    return await Tokens.count();
}