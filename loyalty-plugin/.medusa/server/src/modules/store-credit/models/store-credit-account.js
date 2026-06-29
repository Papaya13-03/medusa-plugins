"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const account_transaction_1 = __importDefault(require("./account-transaction"));
exports.default = utils_1.model
    .define({ tableName: "store_credit_account", name: "StoreCreditAccount" }, {
    id: utils_1.model.id({ prefix: "sc_acc" }).primaryKey(),
    code: utils_1.model.text().nullable(),
    currency_code: utils_1.model.text().searchable(),
    customer_id: utils_1.model.text().nullable(),
    metadata: utils_1.model.json().nullable(),
    transactions: utils_1.model.hasMany(() => account_transaction_1.default, {
        mappedBy: "account",
    }),
})
    .indexes([
    {
        name: "IDX_customer_id_currency_code",
        on: ["customer_id", "currency_code"],
        unique: true,
        where: "customer_id IS NOT NULL",
    },
]);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RvcmUtY3JlZGl0LWFjY291bnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9zdG9yZS1jcmVkaXQvbW9kZWxzL3N0b3JlLWNyZWRpdC1hY2NvdW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7O0FBQUEsMkRBQXdEO0FBQ3hELGdGQUF1RDtBQUV2RCxrQkFBZSxhQUFLO0tBQ2pCLE1BQU0sQ0FDTCxFQUFFLFNBQVMsRUFBRSxzQkFBc0IsRUFBRSxJQUFJLEVBQUUsb0JBQW9CLEVBQUUsRUFDakU7SUFDRSxFQUFFLEVBQUUsYUFBSyxDQUFDLEVBQUUsQ0FBQyxFQUFFLE1BQU0sRUFBRSxRQUFRLEVBQUUsQ0FBQyxDQUFDLFVBQVUsRUFBRTtJQUMvQyxJQUFJLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUM3QixhQUFhLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFVBQVUsRUFBRTtJQUN4QyxXQUFXLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUNwQyxRQUFRLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUVqQyxZQUFZLEVBQUUsYUFBSyxDQUFDLE9BQU8sQ0FBQyxHQUFHLEVBQUUsQ0FBQyw2QkFBa0IsRUFBRTtRQUNwRCxRQUFRLEVBQUUsU0FBUztLQUNwQixDQUFDO0NBQ0gsQ0FDRjtLQUNBLE9BQU8sQ0FBQztJQUNQO1FBQ0UsSUFBSSxFQUFFLCtCQUErQjtRQUNyQyxFQUFFLEVBQUUsQ0FBQyxhQUFhLEVBQUUsZUFBZSxDQUFDO1FBQ3BDLE1BQU0sRUFBRSxJQUFJO1FBQ1osS0FBSyxFQUFFLHlCQUF5QjtLQUNqQztDQUNGLENBQUMsQ0FBQyJ9