import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function removeTokenById(id: string) {
    return await Tokens.delete({ id });
}