"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20250127174331 = void 0;
const migrations_1 = require("@zjedene-medusa/framework/mikro-orm/migrations");
class Migration20250127174331 extends migrations_1.Migration {
    async up() {
        this.addSql('create table if not exists "loyalty_gift_card_invitation" ("id" text not null, "email" text not null, "code" text not null, "status" text check ("status" in (\'pending\', \'accepted\', \'rejected\')) not null default \'pending\', "expires_at" timestamptz null, "gift_card_id" text not null, "metadata" jsonb null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "loyalty_gift_card_invitation_pkey" primary key ("id"));');
        this.addSql('alter table if exists "loyalty_gift_card_invitation" add constraint "loyalty_gift_card_invitation_gift_card_id_unique" unique ("gift_card_id");');
        this.addSql('CREATE UNIQUE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_invitation_code_unique" ON "loyalty_gift_card_invitation" (code) WHERE deleted_at IS NULL;');
        this.addSql('CREATE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_invitation_gift_card_id" ON "loyalty_gift_card_invitation" (gift_card_id) WHERE deleted_at IS NULL;');
        this.addSql('CREATE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_invitation_deleted_at" ON "loyalty_gift_card_invitation" (deleted_at) WHERE deleted_at IS NULL;');
        this.addSql('alter table if exists "loyalty_gift_card_invitation" add constraint "loyalty_gift_card_invitation_gift_card_id_foreign" foreign key ("gift_card_id") references "loyalty_gift_card" ("id") on update cascade;');
    }
    async down() {
        this.addSql('drop table if exists "loyalty_gift_card_invitation" cascade;');
    }
}
exports.Migration20250127174331 = Migration20250127174331;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNTAxMjcxNzQzMzEuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9sb3lhbHR5L21pZ3JhdGlvbnMvTWlncmF0aW9uMjAyNTAxMjcxNzQzMzEudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsK0VBQTJFO0FBRTNFLE1BQWEsdUJBQXdCLFNBQVEsc0JBQVM7SUFDcEQsS0FBSyxDQUFDLEVBQUU7UUFDTixJQUFJLENBQUMsTUFBTSxDQUNULGdnQkFBZ2dCLENBQ2pnQixDQUFDO1FBRUYsSUFBSSxDQUFDLE1BQU0sQ0FDVCxpSkFBaUosQ0FDbEosQ0FBQztRQUVGLElBQUksQ0FBQyxNQUFNLENBQ1QscUpBQXFKLENBQ3RKLENBQUM7UUFFRixJQUFJLENBQUMsTUFBTSxDQUNULHVKQUF1SixDQUN4SixDQUFDO1FBRUYsSUFBSSxDQUFDLE1BQU0sQ0FDVCxtSkFBbUosQ0FDcEosQ0FBQztRQUVGLElBQUksQ0FBQyxNQUFNLENBQ1QsK01BQStNLENBQ2hOLENBQUM7SUFDSixDQUFDO0lBRUQsS0FBSyxDQUFDLElBQUk7UUFDUixJQUFJLENBQUMsTUFBTSxDQUFDLDhEQUE4RCxDQUFDLENBQUM7SUFDOUUsQ0FBQztDQUNGO0FBOUJELDBEQThCQyJ9