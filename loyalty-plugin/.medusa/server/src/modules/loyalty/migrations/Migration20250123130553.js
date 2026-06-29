"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20250123130553 = void 0;
const migrations_1 = require("@zjedene-medusa/framework/mikro-orm/migrations");
class Migration20250123130553 extends migrations_1.Migration {
    async up() {
        this.addSql('create table if not exists "loyalty_gift_card" ("id" text not null, "status" text check ("status" in (\'pending\', \'redeemed\')) not null default \'pending\', "value" numeric not null, "code" text not null, "currency_code" text not null, "expires_at" timestamptz null, "line_item_id" text not null, "customer_id" text not null, "note" text null, "metadata" jsonb null, "raw_value" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "loyalty_gift_card_pkey" primary key ("id"));');
        this.addSql('CREATE UNIQUE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_code_unique" ON "loyalty_gift_card" (code) WHERE deleted_at IS NULL;');
        this.addSql('CREATE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_deleted_at" ON "loyalty_gift_card" (deleted_at) WHERE deleted_at IS NULL;');
        this.addSql('CREATE UNIQUE INDEX IF NOT EXISTS "IDX_line_item_id_customer_id" ON "loyalty_gift_card" (line_item_id, customer_id) WHERE deleted_at IS NULL;');
    }
    async down() {
        this.addSql('drop table if exists "loyalty_gift_card" cascade;');
    }
}
exports.Migration20250123130553 = Migration20250123130553;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNTAxMjMxMzA1NTMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9sb3lhbHR5L21pZ3JhdGlvbnMvTWlncmF0aW9uMjAyNTAxMjMxMzA1NTMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsK0VBQTJFO0FBRTNFLE1BQWEsdUJBQXdCLFNBQVEsc0JBQVM7SUFDcEQsS0FBSyxDQUFDLEVBQUU7UUFDTixJQUFJLENBQUMsTUFBTSxDQUNULHlrQkFBeWtCLENBQzFrQixDQUFDO1FBRUYsSUFBSSxDQUFDLE1BQU0sQ0FDVCwrSEFBK0gsQ0FDaEksQ0FBQztRQUVGLElBQUksQ0FBQyxNQUFNLENBQ1QsNkhBQTZILENBQzlILENBQUM7UUFFRixJQUFJLENBQUMsTUFBTSxDQUNULCtJQUErSSxDQUNoSixDQUFDO0lBQ0osQ0FBQztJQUVELEtBQUssQ0FBQyxJQUFJO1FBQ1IsSUFBSSxDQUFDLE1BQU0sQ0FBQyxtREFBbUQsQ0FBQyxDQUFDO0lBQ25FLENBQUM7Q0FDRjtBQXRCRCwwREFzQkMifQ==