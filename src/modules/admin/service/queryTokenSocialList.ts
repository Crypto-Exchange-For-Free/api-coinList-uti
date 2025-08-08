import { TokenSocial } from "@/databases/mysql/entities/coin_list/TokenSocial";

export async function queryTokenSocialList(tokenId: string) {
    const TokenSocials = await TokenSocial.find({
        where: { tokenId },
    });
    return TokenSocials;
}