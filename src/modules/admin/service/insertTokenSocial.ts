import { TokenSocial } from "@/databases/mysql/entities/coin_list/TokenSocial";

export async function insertTokenSocial(tokenSocial: TokenSocial | TokenSocial[]) {
    return await TokenSocial.createQueryBuilder()
    .insert()
    .into(TokenSocial)
    .values(tokenSocial)
    .orIgnore()
    .execute()
}