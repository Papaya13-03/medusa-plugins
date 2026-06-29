"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20250520081315 = void 0;
const migrations_1 = require("@zjedene-medusa/framework/mikro-orm/migrations");
class Migration20250520081315 extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table if exists "store_credit_account" alter column "customer_id" type text using ("customer_id"::text);`);
        this.addSql(`alter table if exists "store_credit_account" alter column "customer_id" drop not null;`);
    }
    async down() {
        this.addSql(`alter table if exists "store_credit_account" alter column "customer_id" type text using ("customer_id"::text);`);
        this.addSql(`alter table if exists "store_credit_account" alter column "customer_id" set not null;`);
    }
}
exports.Migration20250520081315 = Migration20250520081315;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNTA1MjAwODEzMTUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9zdG9yZS1jcmVkaXQvbWlncmF0aW9ucy9NaWdyYXRpb24yMDI1MDUyMDA4MTMxNS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwrRUFBMkU7QUFFM0UsTUFBYSx1QkFBd0IsU0FBUSxzQkFBUztJQUUzQyxLQUFLLENBQUMsRUFBRTtRQUNmLElBQUksQ0FBQyxNQUFNLENBQUMsZ0hBQWdILENBQUMsQ0FBQztRQUM5SCxJQUFJLENBQUMsTUFBTSxDQUFDLHdGQUF3RixDQUFDLENBQUM7SUFDeEcsQ0FBQztJQUVRLEtBQUssQ0FBQyxJQUFJO1FBQ2pCLElBQUksQ0FBQyxNQUFNLENBQUMsZ0hBQWdILENBQUMsQ0FBQztRQUM5SCxJQUFJLENBQUMsTUFBTSxDQUFDLHVGQUF1RixDQUFDLENBQUM7SUFDdkcsQ0FBQztDQUVGO0FBWkQsMERBWUMifQ==