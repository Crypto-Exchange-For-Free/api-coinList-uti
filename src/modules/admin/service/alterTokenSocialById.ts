import { TokenSocial } from "@/databases/mysql/entities/coin_list/TokenSocial";

export async function alterTokenSocialById(tokenSocial) {
    return await TokenSocial.update(
        { id: tokenSocial.id },
        { ...tokenSocial }
    )
}