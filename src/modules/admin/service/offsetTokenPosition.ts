import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function offsetTokenPosition(id: string, position: number) {
    return await Tokens.update({ id }, { position });
}