import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function alterTokenById(token: Omit<Tokens, 'tokenSocials'>) {
    return await Tokens.update({ id: token.id }, { ...token });
}