"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20250617080328 = void 0;
const migrations_1 = require("@zjedene-medusa/framework/mikro-orm/migrations");
class Migration20250617080328 extends migrations_1.Migration {
    async up() {
        this.addSql(`drop table if exists "loyalty_gift_card_invitation" cascade;`);
        this.addSql(`alter table if exists "loyalty_gift_card" drop column if exists "customer_id";`);
    }
    async down() {
        this.addSql(`create table if not exists "loyalty_gift_card_invitation" ("id" text not null, "email" text not null, "code" text not null, "status" text check ("status" in ('pending', 'accepted', 'rejected')) not null default 'pending', "expires_at" timestamptz null, "gift_card_id" text not null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "loyalty_gift_card_invitation_pkey" primary key ("id"));`);
        this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_invitation_code_unique" ON "loyalty_gift_card_invitation" (code) WHERE deleted_at IS NULL;`);
        this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_invitation_gift_card_id_unique" ON "loyalty_gift_card_invitation" (gift_card_id) WHERE deleted_at IS NULL;`);
        this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_invitation_deleted_at" ON "loyalty_gift_card_invitation" (deleted_at) WHERE deleted_at IS NULL;`);
        this.addSql(`alter table if exists "loyalty_gift_card_invitation" add constraint "loyalty_gift_card_invitation_gift_card_id_foreign" foreign key ("gift_card_id") references "loyalty_gift_card" ("id") on update cascade;`);
        this.addSql(`alter table if exists "loyalty_gift_card" add column if not exists "customer_id" text null;`);
    }
}
exports.Migration20250617080328 = Migration20250617080328;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNTA2MTcwODAzMjguanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9sb3lhbHR5L21pZ3JhdGlvbnMvTWlncmF0aW9uMjAyNTA2MTcwODAzMjgudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsK0VBQTJFO0FBRTNFLE1BQWEsdUJBQXdCLFNBQVEsc0JBQVM7SUFFM0MsS0FBSyxDQUFDLEVBQUU7UUFDZixJQUFJLENBQUMsTUFBTSxDQUFDLDhEQUE4RCxDQUFDLENBQUM7UUFFNUUsSUFBSSxDQUFDLE1BQU0sQ0FBQyxnRkFBZ0YsQ0FBQyxDQUFDO0lBQ2hHLENBQUM7SUFFUSxLQUFLLENBQUMsSUFBSTtRQUNqQixJQUFJLENBQUMsTUFBTSxDQUFDLHdmQUF3ZixDQUFDLENBQUM7UUFDdGdCLElBQUksQ0FBQyxNQUFNLENBQUMscUpBQXFKLENBQUMsQ0FBQztRQUNuSyxJQUFJLENBQUMsTUFBTSxDQUFDLHFLQUFxSyxDQUFDLENBQUM7UUFDbkwsSUFBSSxDQUFDLE1BQU0sQ0FBQyxtSkFBbUosQ0FBQyxDQUFDO1FBRWpLLElBQUksQ0FBQyxNQUFNLENBQUMsK01BQStNLENBQUMsQ0FBQztRQUU3TixJQUFJLENBQUMsTUFBTSxDQUFDLDZGQUE2RixDQUFDLENBQUM7SUFDN0csQ0FBQztDQUVGO0FBbkJELDBEQW1CQyJ9