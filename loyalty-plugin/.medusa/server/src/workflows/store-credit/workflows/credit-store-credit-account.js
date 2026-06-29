"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.creditStoreCreditAccountWorkflow = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const credit_account_1 = require("../steps/credit-account");
const validateStoreCreditAccountInputStep = (0, workflows_sdk_1.createStep)("validate-store-credit-account-input", async function (input) {
    if (input.amount <= 0) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Amount must be greater than 0");
    }
});
/**
 * This workflow credits a specific store credit account with an amount. It validates
 * that the amount is greater than zero and that the account exists before crediting.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around crediting a store credit account.
 *
 * @example
 * await creditStoreCreditAccountWorkflow(container)
 *   .run({
 *     input: {
 *       account_id: "sca_123",
 *       amount: 100,
 *       note: "Loyalty reward",
 *       reference: "order",
 *       reference_id: "order_123",
 *     },
 *   })
 *
 * @summary
 *
 * Credit a store credit account.
 */
exports.creditStoreCreditAccountWorkflow = (0, workflows_sdk_1.createWorkflow)("credit-store-credit-account", function (input) {
    validateStoreCreditAccountInputStep(input);
    const storeCreditAccountData = (0, core_flows_1.useQueryGraphStep)({
        entity: "store_credit_account",
        fields: ["id", "code", "customer_id", "currency_code", "balance"],
        filters: { id: input.account_id },
        options: { throwIfKeyNotFound: true },
    });
    const storeCreditAccount = (0, workflows_sdk_1.transform)({ storeCreditAccountData }, ({ storeCreditAccountData }) => {
        return storeCreditAccountData.data[0];
    });
    const amount = (0, workflows_sdk_1.transform)({ input }, ({ input }) => {
        return utils_1.MathBN.convert(input.amount);
    });
    const transactionInfo = (0, workflows_sdk_1.transform)({ input }, ({ input }) => {
        return {
            note: input.note || "",
            reference: input.reference || "",
            reference_id: input.reference_id || "",
        };
    });
    (0, credit_account_1.creditAccountStep)([
        {
            account_id: storeCreditAccount.id,
            amount: amount,
            note: transactionInfo.note,
            reference: transactionInfo.reference,
            reference_id: transactionInfo.reference_id,
        },
    ]);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlZGl0LXN0b3JlLWNyZWRpdC1hY2NvdW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL3dvcmtmbG93cy9zdG9yZS1jcmVkaXQvd29ya2Zsb3dzL2NyZWRpdC1zdG9yZS1jcmVkaXQtYWNjb3VudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwyREFBc0U7QUFDdEUsa0VBQXNFO0FBQ3RFLDJFQUFnRztBQUdoRyw0REFBNEQ7QUFPNUQsTUFBTSxtQ0FBbUMsR0FBRyxJQUFBLDBCQUFVLEVBQ3BELHFDQUFxQyxFQUNyQyxLQUFLLFdBQVcsS0FBcUM7SUFDbkQsSUFBSSxLQUFLLENBQUMsTUFBTSxJQUFJLENBQUMsRUFBRSxDQUFDO1FBQ3RCLE1BQU0sSUFBSSxtQkFBVyxDQUNuQixtQkFBVyxDQUFDLEtBQUssQ0FBQyxZQUFZLEVBQzlCLCtCQUErQixDQUNoQyxDQUFDO0lBQ0osQ0FBQztBQUNILENBQUMsQ0FDRixDQUFDO0FBRUY7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FzQkc7QUFDVSxRQUFBLGdDQUFnQyxHQUFHLElBQUEsOEJBQWMsRUFDNUQsNkJBQTZCLEVBQzdCLFVBQVUsS0FBNEM7SUFDcEQsbUNBQW1DLENBQUMsS0FBSyxDQUFDLENBQUM7SUFFM0MsTUFBTSxzQkFBc0IsR0FBRyxJQUFBLDhCQUFpQixFQUFDO1FBQy9DLE1BQU0sRUFBRSxzQkFBc0I7UUFDOUIsTUFBTSxFQUFFLENBQUMsSUFBSSxFQUFFLE1BQU0sRUFBRSxhQUFhLEVBQUUsZUFBZSxFQUFFLFNBQVMsQ0FBQztRQUNqRSxPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxDQUFDLFVBQVUsRUFBRTtRQUNqQyxPQUFPLEVBQUUsRUFBRSxrQkFBa0IsRUFBRSxJQUFJLEVBQUU7S0FDdEMsQ0FBQyxDQUFDO0lBRUgsTUFBTSxrQkFBa0IsR0FBRyxJQUFBLHlCQUFTLEVBQ2xDLEVBQUUsc0JBQXNCLEVBQUUsRUFDMUIsQ0FBQyxFQUFFLHNCQUFzQixFQUFFLEVBQUUsRUFBRTtRQUM3QixPQUFPLHNCQUFzQixDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUN4QyxDQUFDLENBQ0YsQ0FBQztJQUVGLE1BQU0sTUFBTSxHQUFHLElBQUEseUJBQVMsRUFBQyxFQUFFLEtBQUssRUFBRSxFQUFFLENBQUMsRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFO1FBQ2hELE9BQU8sY0FBTSxDQUFDLE9BQU8sQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUM7SUFDdEMsQ0FBQyxDQUFDLENBQUM7SUFFSCxNQUFNLGVBQWUsR0FBRyxJQUFBLHlCQUFTLEVBQUMsRUFBRSxLQUFLLEVBQUUsRUFBRSxDQUFDLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRTtRQUN6RCxPQUFPO1lBQ0wsSUFBSSxFQUFFLEtBQUssQ0FBQyxJQUFJLElBQUksRUFBRTtZQUN0QixTQUFTLEVBQUUsS0FBSyxDQUFDLFNBQVMsSUFBSSxFQUFFO1lBQ2hDLFlBQVksRUFBRSxLQUFLLENBQUMsWUFBWSxJQUFJLEVBQUU7U0FDdkMsQ0FBQztJQUNKLENBQUMsQ0FBQyxDQUFDO0lBRUgsSUFBQSxrQ0FBaUIsRUFBQztRQUNoQjtZQUNFLFVBQVUsRUFBRSxrQkFBa0IsQ0FBQyxFQUFFO1lBQ2pDLE1BQU0sRUFBRSxNQUFNO1lBQ2QsSUFBSSxFQUFFLGVBQWUsQ0FBQyxJQUFJO1lBQzFCLFNBQVMsRUFBRSxlQUFlLENBQUMsU0FBUztZQUNwQyxZQUFZLEVBQUUsZUFBZSxDQUFDLFlBQVk7U0FDM0M7S0FDRixDQUFDLENBQUM7QUFDTCxDQUFDLENBQ0YsQ0FBQyJ9