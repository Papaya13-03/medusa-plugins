"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20250520081315 = void 0;
const migrations_1 = require("@zjedene-medusa/framework/mikro-orm/migrations");
class Migration20250520081315 extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table if exists "store_credit_account" add column "code" text;`);
        this.addSql(`create unique index if not exists "IDX_store_credit_account_code_unique" on "store_credit_account" (code) where deleted_at is null;`);
    }
    async down() {
        this.addSql(`alter table if exists "store_credit_account" drop column "code";`);
        this.addSql(`drop index if exists "IDX_store_credit_account_code_unique";`);
    }
}
exports.Migration20250520081315 = Migration20250520081315;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNTA2MjYwODEzMTUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9zdG9yZS1jcmVkaXQvbWlncmF0aW9ucy9NaWdyYXRpb24yMDI1MDYyNjA4MTMxNS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwrRUFBMkU7QUFFM0UsTUFBYSx1QkFBd0IsU0FBUSxzQkFBUztJQUMzQyxLQUFLLENBQUMsRUFBRTtRQUNmLElBQUksQ0FBQyxNQUFNLENBQ1Qsc0VBQXNFLENBQ3ZFLENBQUM7UUFDRixJQUFJLENBQUMsTUFBTSxDQUNULHFJQUFxSSxDQUN0SSxDQUFDO0lBQ0osQ0FBQztJQUVRLEtBQUssQ0FBQyxJQUFJO1FBQ2pCLElBQUksQ0FBQyxNQUFNLENBQ1Qsa0VBQWtFLENBQ25FLENBQUM7UUFDRixJQUFJLENBQUMsTUFBTSxDQUFDLDhEQUE4RCxDQUFDLENBQUM7SUFDOUUsQ0FBQztDQUNGO0FBaEJELDBEQWdCQyJ9