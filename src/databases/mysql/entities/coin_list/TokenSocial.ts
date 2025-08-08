import { SocialType } from "@/common/types/SocialType";
import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("token_social", { schema: "coin_list_production" })
export class TokenSocial extends BaseEntity {
    @PrimaryGeneratedColumn('increment', { name: "id" })
    id: string;

    @Column('bigint', { name: "token_id" })
    tokenId: string;

    @Column("varchar", { name: "url", length: 255 })
    url: string;

    @Column({ name: 'social_type', type: "enum", enum: SocialType })
    socialType: SocialType;
}