"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.creditAccountsWorkflow = void 0;
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const credit_account_1 = require("../steps/credit-account");
/**
 * This workflow credits one or more store credit accounts with transactions.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around crediting store credit accounts.
 *
 * @example
 * const { result } = await creditAccountsWorkflow(container)
 *   .run({
 *     input: [
 *       {
 *         account_id: "sca_123",
 *         amount: 100,
 *         reference: "gift_card",
 *         reference_id: "gc_123",
 *       },
 *     ],
 *   })
 *
 * @summary
 *
 * Credit one or more store credit accounts.
 */
exports.creditAccountsWorkflow = (0, workflows_sdk_1.createWorkflow)("credit-accounts", function (input) {
    return new workflows_sdk_1.WorkflowResponse((0, credit_account_1.creditAccountStep)(input));
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlZGl0LWFjY291bnRzLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL3dvcmtmbG93cy9zdG9yZS1jcmVkaXQvd29ya2Zsb3dzL2NyZWRpdC1hY2NvdW50cy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwyRUFBMkY7QUFFM0YsNERBQTREO0FBTzVEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBc0JHO0FBQ1UsUUFBQSxzQkFBc0IsR0FBRyxJQUFBLDhCQUFjLEVBQ2xELGlCQUFpQixFQUNqQixVQUFVLEtBQWtDO0lBQzFDLE9BQU8sSUFBSSxnQ0FBZ0IsQ0FBQyxJQUFBLGtDQUFpQixFQUFDLEtBQUssQ0FBQyxDQUFDLENBQUM7QUFDeEQsQ0FBQyxDQUNGLENBQUMifQ==