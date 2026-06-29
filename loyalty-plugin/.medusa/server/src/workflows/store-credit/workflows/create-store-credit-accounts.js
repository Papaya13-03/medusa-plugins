"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStoreCreditAccountsWorkflow = exports.validateStoreCreditAccountInputStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const create_store_credit_accounts_1 = require("../steps/create-store-credit-accounts");
/**
 * This step validates the input for creating store credit accounts. It throws an
 * error if no input is provided or if any entry is missing a currency code.
 *
 * @example
 * const data = validateStoreCreditAccountInputStep([
 *   { customer_id: "cust_123", currency_code: "usd" },
 * ])
 */
exports.validateStoreCreditAccountInputStep = (0, workflows_sdk_1.createStep)("validate-store-credit-account-input", async function (input) {
    if (input.length === 0) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "No input provided");
    }
    if (input.some((i) => !(0, utils_1.isPresent)(i.currency_code))) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Currency code is required to create a store credit account");
    }
});
/**
 * This workflow creates one or more store credit accounts after validating the input.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around store credit account creation.
 *
 * @example
 * const { result } = await createStoreCreditAccountsWorkflow(container)
 *   .run({
 *     input: [
 *       {
 *         customer_id: "cust_123",
 *         currency_code: "usd",
 *       },
 *     ],
 *   })
 *
 * @summary
 *
 * Create store credit accounts.
 */
exports.createStoreCreditAccountsWorkflow = (0, workflows_sdk_1.createWorkflow)("create-store-credit-accounts", function (input) {
    (0, exports.validateStoreCreditAccountInputStep)(input);
    const createdStoreCreditAccounts = (0, create_store_credit_accounts_1.createStoreCreditAccountsStep)(input);
    return new workflows_sdk_1.WorkflowResponse(createdStoreCreditAccounts);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlYXRlLXN0b3JlLWNyZWRpdC1hY2NvdW50cy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy93b3JrZmxvd3Mvc3RvcmUtY3JlZGl0L3dvcmtmbG93cy9jcmVhdGUtc3RvcmUtY3JlZGl0LWFjY291bnRzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLDJEQUF5RTtBQUN6RSwyRUFJaUQ7QUFFakQsd0ZBQXNGO0FBRXRGOzs7Ozs7OztHQVFHO0FBQ1UsUUFBQSxtQ0FBbUMsR0FBRyxJQUFBLDBCQUFVLEVBQzNELHFDQUFxQyxFQUNyQyxLQUFLLFdBQVcsS0FBdUM7SUFDckQsSUFBSSxLQUFLLENBQUMsTUFBTSxLQUFLLENBQUMsRUFBRSxDQUFDO1FBQ3ZCLE1BQU0sSUFBSSxtQkFBVyxDQUNuQixtQkFBVyxDQUFDLEtBQUssQ0FBQyxZQUFZLEVBQzlCLG1CQUFtQixDQUNwQixDQUFDO0lBQ0osQ0FBQztJQUVELElBQUksS0FBSyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxJQUFBLGlCQUFTLEVBQUMsQ0FBQyxDQUFDLGFBQWEsQ0FBQyxDQUFDLEVBQUUsQ0FBQztRQUNuRCxNQUFNLElBQUksbUJBQVcsQ0FDbkIsbUJBQVcsQ0FBQyxLQUFLLENBQUMsWUFBWSxFQUM5Qiw0REFBNEQsQ0FDN0QsQ0FBQztJQUNKLENBQUM7QUFDSCxDQUFDLENBQ0YsQ0FBQztBQW9CRjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FvQkc7QUFDVSxRQUFBLGlDQUFpQyxHQUFHLElBQUEsOEJBQWMsRUFDN0QsOEJBQThCLEVBQzlCLFVBQVUsS0FBNkM7SUFDckQsSUFBQSwyQ0FBbUMsRUFBQyxLQUFLLENBQUMsQ0FBQztJQUUzQyxNQUFNLDBCQUEwQixHQUFHLElBQUEsNERBQTZCLEVBQUMsS0FBSyxDQUFDLENBQUM7SUFDeEUsT0FBTyxJQUFJLGdDQUFnQixDQUFDLDBCQUEwQixDQUFDLENBQUM7QUFDMUQsQ0FBQyxDQUNGLENBQUMifQ==