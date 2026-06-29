"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.debitAccountsWorkflow = void 0;
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const debit_account_1 = require("../steps/debit-account");
/**
 * This workflow debits one or more store credit accounts by creating debit transactions.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around debiting store credit accounts.
 *
 * @example
 * const { result } = await debitAccountsWorkflow(container)
 *   .run({
 *     input: [
 *       {
 *         account_id: "sca_123",
 *         amount: 50,
 *         reference: "cart",
 *         reference_id: "cart_123",
 *       },
 *     ],
 *   })
 *
 * @summary
 *
 * Debit one or more store credit accounts.
 */
exports.debitAccountsWorkflow = (0, workflows_sdk_1.createWorkflow)("debit-accounts", function (input) {
    return new workflows_sdk_1.WorkflowResponse((0, debit_account_1.debitAccountStep)(input));
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGViaXQtYWNjb3VudHMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL3N0b3JlLWNyZWRpdC93b3JrZmxvd3MvZGViaXQtYWNjb3VudHMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkVBQTJGO0FBRTNGLDBEQUEwRDtBQU8xRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQXNCRztBQUNVLFFBQUEscUJBQXFCLEdBQUcsSUFBQSw4QkFBYyxFQUNqRCxnQkFBZ0IsRUFDaEIsVUFBVSxLQUFpQztJQUN6QyxPQUFPLElBQUksZ0NBQWdCLENBQUMsSUFBQSxnQ0FBZ0IsRUFBQyxLQUFLLENBQUMsQ0FBQyxDQUFDO0FBQ3ZELENBQUMsQ0FDRixDQUFDIn0=