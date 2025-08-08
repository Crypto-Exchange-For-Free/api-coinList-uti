import { TokenSocial } from "@/databases/mysql/entities/coin_list/TokenSocial";

export async function removeTokenSocialById(id: string | string[]) {
    if (!id.length) return;
    return await TokenSocial.delete(id);
}