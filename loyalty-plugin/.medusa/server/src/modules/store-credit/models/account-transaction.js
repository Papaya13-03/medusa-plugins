"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const types_1 = require("../../../types");
const store_credit_account_1 = __importDefault(require("./store-credit-account"));
exports.default = utils_1.model.define({ tableName: "store_credit_account_transaction", name: "AccountTransaction" }, {
    id: utils_1.model.id({ prefix: "sc_trx" }).primaryKey(),
    amount: utils_1.model.bigNumber(),
    type: utils_1.model.enum(types_1.TransactionType),
    reference: utils_1.model.text(),
    reference_id: utils_1.model.text(),
    note: utils_1.model.text().nullable(),
    account: utils_1.model.belongsTo(() => store_credit_account_1.default, {
        mappedBy: "transactions",
    }),
    metadata: utils_1.model.json().nullable(),
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWNjb3VudC10cmFuc2FjdGlvbi5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3N0b3JlLWNyZWRpdC9tb2RlbHMvYWNjb3VudC10cmFuc2FjdGlvbi50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7OztBQUFBLDJEQUF3RDtBQUN4RCwwQ0FBaUQ7QUFDakQsa0ZBQXdEO0FBRXhELGtCQUFlLGFBQUssQ0FBQyxNQUFNLENBQ3pCLEVBQUUsU0FBUyxFQUFFLGtDQUFrQyxFQUFFLElBQUksRUFBRSxvQkFBb0IsRUFBRSxFQUM3RTtJQUNFLEVBQUUsRUFBRSxhQUFLLENBQUMsRUFBRSxDQUFDLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxDQUFDLENBQUMsVUFBVSxFQUFFO0lBRS9DLE1BQU0sRUFBRSxhQUFLLENBQUMsU0FBUyxFQUFFO0lBQ3pCLElBQUksRUFBRSxhQUFLLENBQUMsSUFBSSxDQUFDLHVCQUFlLENBQUM7SUFDakMsU0FBUyxFQUFFLGFBQUssQ0FBQyxJQUFJLEVBQUU7SUFDdkIsWUFBWSxFQUFFLGFBQUssQ0FBQyxJQUFJLEVBQUU7SUFDMUIsSUFBSSxFQUFFLGFBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQyxRQUFRLEVBQUU7SUFFN0IsT0FBTyxFQUFFLGFBQUssQ0FBQyxTQUFTLENBQUMsR0FBRyxFQUFFLENBQUMsOEJBQWtCLEVBQUU7UUFDakQsUUFBUSxFQUFFLGNBQWM7S0FDekIsQ0FBQztJQUVGLFFBQVEsRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsUUFBUSxFQUFFO0NBQ2xDLENBQ0YsQ0FBQyJ9