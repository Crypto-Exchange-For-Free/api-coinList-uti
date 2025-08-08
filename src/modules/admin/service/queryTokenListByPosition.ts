import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";
import { And, LessThan, LessThanOrEqual, MoreThan, MoreThanOrEqual } from "typeorm";

export async function queryTokenIdListByPosition(from: number, to: number) {
    const tokens = await Tokens.find({
        where: {
            position: And(MoreThanOrEqual(from), LessThanOrEqual(to)),
        },
        select: { id: true, position: true }
    });
    return tokens;
}