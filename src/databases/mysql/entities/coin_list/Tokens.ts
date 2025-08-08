import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { TokenSocial } from "./TokenSocial";

@Entity("tokens", { schema: "coin_list_production" })
export class Tokens extends BaseEntity {
    @PrimaryGeneratedColumn('increment', { name: "id" })
    id: string;

    @Column('varchar', { name: "currency_id", length: 20 })
    currencyId: string;

    @Column("varchar", { name: "title", length: 255 })
    title: string;

    @Column("text", { name: "information" })
    information: string;

    @Column("varchar", { name: "official_website", length: 255 })
    officialWebsite: string;

    @Column("datetime", { name: "release_date" })
    releaseDate: Date;

    @Column("float", { name: "maximum_supply", default: () => 0.0000000000000000 })
    maximumSupply: number;

    @Column("datetime", { name: "created_at" })
    createdAt: Date;

    @Column("datetime", { name: "updated_at" })
    updatedAt: Date;

    @Column("int", { name: "position" })
    position: number;

    @Column("varchar", { name: "blockchain_type" })
    blockchainType: string;

    @Column("varchar", { name: "blockchain_explorer_display" })
    blockchainExplorerDisplay: string;

    @Column("varchar", { name: "blockchain_explorer_url" })
    blockchainExplorerUrl: string;
}