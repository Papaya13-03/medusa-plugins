"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.creditAccountStep = void 0;
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
/**
 * This step credits one or more store credit accounts with transactions.
 * The step supports rollback by deleting the created transactions.
 *
 * @example
 * const data = creditAccountStep([
 *   {
 *     account_id: "sca_123",
 *     amount: 100,
 *     reference: "gift_card",
 *     reference_id: "gc_123",
 *   },
 * ])
 */
exports.creditAccountStep = (0, workflows_sdk_1.createStep)("credit-account", async (input, { container }) => {
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    const transactions = await module.creditAccounts(input);
    return new workflows_sdk_1.StepResponse(transactions, transactions.map((t) => t.id));
}, async (ids, { container }) => {
    if (!ids?.length) {
        return;
    }
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    await module.deleteTransactions(ids);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlZGl0LWFjY291bnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL3N0b3JlLWNyZWRpdC9zdGVwcy9jcmVkaXQtYWNjb3VudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwyRUFBbUY7QUFDbkYsMENBSXdCO0FBT3hCOzs7Ozs7Ozs7Ozs7O0dBYUc7QUFDVSxRQUFBLGlCQUFpQixHQUFHLElBQUEsMEJBQVUsRUFDekMsZ0JBQWdCLEVBQ2hCLEtBQUssRUFBRSxLQUE2QixFQUFFLEVBQUUsU0FBUyxFQUFFLEVBQUUsRUFBRTtJQUNyRCxNQUFNLE1BQU0sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUM5QixvQkFBWSxDQUFDLFlBQVksQ0FDMUIsQ0FBQztJQUVGLE1BQU0sWUFBWSxHQUFHLE1BQU0sTUFBTSxDQUFDLGNBQWMsQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUV4RCxPQUFPLElBQUksNEJBQVksQ0FDckIsWUFBWSxFQUNaLFlBQVksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FDOUIsQ0FBQztBQUNKLENBQUMsRUFDRCxLQUFLLEVBQUUsR0FBRyxFQUFFLEVBQUUsU0FBUyxFQUFFLEVBQUUsRUFBRTtJQUMzQixJQUFJLENBQUMsR0FBRyxFQUFFLE1BQU0sRUFBRSxDQUFDO1FBQ2pCLE9BQU87SUFDVCxDQUFDO0lBRUQsTUFBTSxNQUFNLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FDOUIsb0JBQVksQ0FBQyxZQUFZLENBQzFCLENBQUM7SUFFRixNQUFNLE1BQU0sQ0FBQyxrQkFBa0IsQ0FBQyxHQUFHLENBQUMsQ0FBQztBQUN2QyxDQUFDLENBQ0YsQ0FBQyJ9