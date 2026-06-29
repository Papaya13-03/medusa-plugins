"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20250206144714 = void 0;
const migrations_1 = require("@zjedene-medusa/framework/mikro-orm/migrations");
class Migration20250206144714 extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table if exists "loyalty_gift_card" add column if not exists "reference_id" text null, add column if not exists "reference" text null;`);
    }
    async down() {
        this.addSql(`alter table if exists "loyalty_gift_card" drop column if exists "reference_id", drop column if exists "reference";`);
    }
}
exports.Migration20250206144714 = Migration20250206144714;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNTAyMDYxNDQ3MTQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9sb3lhbHR5L21pZ3JhdGlvbnMvTWlncmF0aW9uMjAyNTAyMDYxNDQ3MTQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsK0VBQTJFO0FBRTNFLE1BQWEsdUJBQXdCLFNBQVEsc0JBQVM7SUFDM0MsS0FBSyxDQUFDLEVBQUU7UUFDZixJQUFJLENBQUMsTUFBTSxDQUNULDhJQUE4SSxDQUMvSSxDQUFDO0lBQ0osQ0FBQztJQUVRLEtBQUssQ0FBQyxJQUFJO1FBQ2pCLElBQUksQ0FBQyxNQUFNLENBQ1Qsb0hBQW9ILENBQ3JILENBQUM7SUFDSixDQUFDO0NBQ0Y7QUFaRCwwREFZQyJ9