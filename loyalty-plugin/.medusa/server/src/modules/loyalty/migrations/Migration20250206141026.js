"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20250206141026 = void 0;
const migrations_1 = require("@zjedene-medusa/framework/mikro-orm/migrations");
class Migration20250206141026 extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table if exists "loyalty_gift_card_invitation" drop constraint if exists "loyalty_gift_card_invitation_gift_card_id_unique";`);
        this.addSql(`drop index if exists "loyalty_gift_card_invitation_gift_card_id_unique";`);
        this.addSql(`drop index if exists "IDX_loyalty_gift_card_invitation_gift_card_id";`);
        this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_invitation_gift_card_id_unique" ON "loyalty_gift_card_invitation" (gift_card_id) WHERE deleted_at IS NULL;`);
    }
    async down() {
        this.addSql(`drop index if exists "IDX_loyalty_gift_card_invitation_gift_card_id_unique";`);
        this.addSql(`alter table if exists "loyalty_gift_card_invitation" add constraint "loyalty_gift_card_invitation_gift_card_id_unique" unique ("gift_card_id");`);
        this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_loyalty_gift_card_invitation_gift_card_id" ON "loyalty_gift_card_invitation" (gift_card_id) WHERE deleted_at IS NULL;`);
    }
}
exports.Migration20250206141026 = Migration20250206141026;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNTAyMDYxNDEwMjYuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9sb3lhbHR5L21pZ3JhdGlvbnMvTWlncmF0aW9uMjAyNTAyMDYxNDEwMjYudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsK0VBQTJFO0FBRTNFLE1BQWEsdUJBQXdCLFNBQVEsc0JBQVM7SUFDM0MsS0FBSyxDQUFDLEVBQUU7UUFDZixJQUFJLENBQUMsTUFBTSxDQUNULG9JQUFvSSxDQUNySSxDQUFDO1FBQ0YsSUFBSSxDQUFDLE1BQU0sQ0FDVCwwRUFBMEUsQ0FDM0UsQ0FBQztRQUNGLElBQUksQ0FBQyxNQUFNLENBQ1QsdUVBQXVFLENBQ3hFLENBQUM7UUFFRixJQUFJLENBQUMsTUFBTSxDQUNULHFLQUFxSyxDQUN0SyxDQUFDO0lBQ0osQ0FBQztJQUVRLEtBQUssQ0FBQyxJQUFJO1FBQ2pCLElBQUksQ0FBQyxNQUFNLENBQ1QsOEVBQThFLENBQy9FLENBQUM7UUFFRixJQUFJLENBQUMsTUFBTSxDQUNULGlKQUFpSixDQUNsSixDQUFDO1FBQ0YsSUFBSSxDQUFDLE1BQU0sQ0FDVCx1SkFBdUosQ0FDeEosQ0FBQztJQUNKLENBQUM7Q0FDRjtBQTdCRCwwREE2QkMifQ==