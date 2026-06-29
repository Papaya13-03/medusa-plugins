"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.debitAccountStep = void 0;
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
/**
 * This step debits one or more store credit accounts by creating debit transactions.
 * The step supports rollback by deleting the created transactions.
 *
 * @example
 * const data = debitAccountStep([
 *   {
 *     account_id: "sca_123",
 *     amount: 50,
 *     reference: "cart",
 *     reference_id: "cart_123",
 *   },
 * ])
 */
exports.debitAccountStep = (0, workflows_sdk_1.createStep)("debit-account", async (input, { container }) => {
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    const transactions = await module.debitAccounts(input);
    return new workflows_sdk_1.StepResponse(transactions, transactions.map((t) => t.id));
}, async (ids, { container }) => {
    if (!ids?.length) {
        return;
    }
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    await module.deleteTransactions(ids);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGViaXQtYWNjb3VudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy93b3JrZmxvd3Mvc3RvcmUtY3JlZGl0L3N0ZXBzL2RlYml0LWFjY291bnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkVBQW1GO0FBQ25GLDBDQUl3QjtBQU94Qjs7Ozs7Ozs7Ozs7OztHQWFHO0FBQ1UsUUFBQSxnQkFBZ0IsR0FBRyxJQUFBLDBCQUFVLEVBQ3hDLGVBQWUsRUFDZixLQUFLLEVBQUUsS0FBNEIsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUU7SUFDcEQsTUFBTSxNQUFNLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FDOUIsb0JBQVksQ0FBQyxZQUFZLENBQzFCLENBQUM7SUFFRixNQUFNLFlBQVksR0FBRyxNQUFNLE1BQU0sQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLENBQUM7SUFFdkQsT0FBTyxJQUFJLDRCQUFZLENBQ3JCLFlBQVksRUFDWixZQUFZLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQzlCLENBQUM7QUFDSixDQUFDLEVBQ0QsS0FBSyxFQUFFLEdBQUcsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUU7SUFDM0IsSUFBSSxDQUFDLEdBQUcsRUFBRSxNQUFNLEVBQUUsQ0FBQztRQUNqQixPQUFPO0lBQ1QsQ0FBQztJQUVELE1BQU0sTUFBTSxHQUFHLFNBQVMsQ0FBQyxPQUFPLENBQzlCLG9CQUFZLENBQUMsWUFBWSxDQUMxQixDQUFDO0lBRUYsTUFBTSxNQUFNLENBQUMsa0JBQWtCLENBQUMsR0FBRyxDQUFDLENBQUM7QUFDdkMsQ0FBQyxDQUNGLENBQUMifQ==