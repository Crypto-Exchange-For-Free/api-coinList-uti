import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function insertToken(token: Omit<Tokens, 'id'>) {
    const createToken = Tokens.create(token);
    return await createToken.save();
}