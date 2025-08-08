import { Tokens } from "@/databases/mysql/entities/coin_list/Tokens";

export async function insertOrAlterTokens(token: Tokens | Tokens[]) {
    return await Tokens.createQueryBuilder()
    .insert()
    .into(Tokens)
    .values(token)
    .orUpdate(
        [
            "currency_id",
            "title",
            "information",
            "official_website",
            "release_date",
            "maximum_supply",
            "updated_at",
            "blockchain_type",
            "blockchain_explorer_display",
            "blockchain_explorer_url",
        ],
        ["id"],
        { skipUpdateIfNoValuesChanged: true },
    )
    .execute();
}