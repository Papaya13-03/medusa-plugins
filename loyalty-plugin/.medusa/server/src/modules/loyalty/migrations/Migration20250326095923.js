"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20250326095923 = void 0;
const migrations_1 = require("@zjedene-medusa/framework/mikro-orm/migrations");
class Migration20250326095923 extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table if exists "loyalty_gift_card" alter column "line_item_id" type text using ("line_item_id"::text);`);
        this.addSql(`alter table if exists "loyalty_gift_card" alter column "line_item_id" drop not null;`);
    }
    async down() {
        this.addSql(`alter table if exists "loyalty_gift_card" alter column "line_item_id" type text using ("line_item_id"::text);`);
        this.addSql(`alter table if exists "loyalty_gift_card" alter column "line_item_id" set not null;`);
    }
}
exports.Migration20250326095923 = Migration20250326095923;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWlncmF0aW9uMjAyNTAzMjYwOTU5MjMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9sb3lhbHR5L21pZ3JhdGlvbnMvTWlncmF0aW9uMjAyNTAzMjYwOTU5MjMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsK0VBQTJFO0FBRTNFLE1BQWEsdUJBQXdCLFNBQVEsc0JBQVM7SUFFM0MsS0FBSyxDQUFDLEVBQUU7UUFDZixJQUFJLENBQUMsTUFBTSxDQUFDLCtHQUErRyxDQUFDLENBQUM7UUFDN0gsSUFBSSxDQUFDLE1BQU0sQ0FBQyxzRkFBc0YsQ0FBQyxDQUFDO0lBQ3RHLENBQUM7SUFFUSxLQUFLLENBQUMsSUFBSTtRQUNqQixJQUFJLENBQUMsTUFBTSxDQUFDLCtHQUErRyxDQUFDLENBQUM7UUFDN0gsSUFBSSxDQUFDLE1BQU0sQ0FBQyxxRkFBcUYsQ0FBQyxDQUFDO0lBQ3JHLENBQUM7Q0FFRjtBQVpELDBEQVlDIn0=