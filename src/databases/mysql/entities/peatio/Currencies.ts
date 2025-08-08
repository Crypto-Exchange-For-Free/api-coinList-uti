import { BaseEntity, Column, Entity, PrimaryColumn } from "typeorm";

@Entity("currencies", { schema: "peatio_production" })
export class Currencies extends BaseEntity {
    @PrimaryColumn('varchar', { name: "id", length: 20 })
    currencyId: string;

    @Column("text", { name: "description" })
    description: string;

    @Column("varchar", { name: "name", length: 255 })
    name: string;

    @Column("varchar", { name: "homepage", length: 255 })
    homepage: string;

    @Column("varchar", { name: "blockchain_key", length: 32 })
    blockchainKey: string;

    @Column("varchar", { name: "parent_id", length: 255 })
    parentId: Date;

    @Column("varchar", { name: "type", length: 30 })
    type: number;

    @Column("decimal", { name: "deposit_fee", precision: 34, scale: 18, default: () => 0.000000000000000000 })
    depositFee: number;

    @Column("decimal", { name: "min_deposit_amount", precision: 34, scale: 18, default: () => 0.000000000000000000 })
    minDepositAmount: number;

    @Column("decimal", { name: "min_collection_amount", precision: 34, scale: 18, default: () => 0.000000000000000000 })
    minCollectionAmount: number;

    @Column("decimal", { name: "withdraw_fee", precision: 34, scale: 18, default: () => 0.000000000000000000 })
    withdrawFee: number;

    @Column("decimal", { name: "min_withdraw_amount", precision: 34, scale: 18, default: () => 0.000000000000000000 })
    minWithdrawAmount: number;

    @Column("decimal", { name: "withdraw_limit_24h", precision: 34, scale: 18, default: () => 0.000000000000000000 })
    withdrawLimit24h: number;

    @Column("decimal", { name: "withdraw_limit_72h", precision: 34, scale: 18, default: () => 0.000000000000000000 })
    withdrawLimit72h: number;

    @Column("int", { name: "position" })
    position: number;

    @Column("json", { name: "options" })
    options: string;

    @Column("tinyint", { name: "visible" })
    visible: number;

    @Column("tinyint", { name: "deposit_enabled" })
    depositEnabled: number;

    @Column("tinyint", { name: "withdrawal_enabled" })
    withdrawalEnabled: number;

    @Column("bigint", { name: "base_factor" })
    baseFactor: number;

    @Column("tinyint", { name: "precision" })
    precision: number;

    @Column("varchar", { name: "icon_url", length: 255 })
    iconUrl: number;

    @Column("decimal", { name: "price", precision: 34, scale: 18, default: () => 0.000000000000000000 })
    price: number;

    @Column("datetime", { name: "created_at" })
    createdAt: Date;

    @Column("datetime", { name: "updated_at" })
    updatedAt: Date;
}