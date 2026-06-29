"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.claimGiftCardWorkflow = exports.validateClaimGiftCardInputStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const claim_store_credit_account_1 = require("../../store-credit/workflows/claim-store-credit-account");
/**
 * This step validates that a gift card can be claimed. It throws an error if the
 * gift card does not have a store credit account, the gift card's store credit account
 * has no code, or the customer does not have a registered account.
 *
 * @example
 * const data = validateClaimGiftCardInputStep({
 *   giftCard: {
 *     id: "gc_123",
 *     store_credit_account: { id: "sca_123", code: "SC-XXXX" },
 *     // other gift card properties...
 *   },
 *   customer: {
 *     has_account: true,
 *     // other customer properties...
 *   },
 * })
 */
exports.validateClaimGiftCardInputStep = (0, workflows_sdk_1.createStep)("validate-claim-gift-card-input", async function (args) {
    const { giftCard, customer } = args;
    if (!giftCard.store_credit_account?.id) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Gift card does not have a store credit account");
    }
    if (!giftCard.store_credit_account.code) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Gift card does not have a store credit account code");
    }
    if (!customer.has_account) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Only customers with an account can claim a gift card");
    }
});
/**
 * This workflow claims a gift card for a customer. It validates the gift card
 * and customer, then transfers the gift card's store credit account balance to
 * the customer's store credit account. The customer must have a registered account
 * to claim a gift card.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around gift card claiming.
 *
 * @example
 * await claimGiftCardWorkflow(container)
 *   .run({
 *     input: {
 *       code: "GC-XXXX-XXXX",
 *       customer_id: "cust_123",
 *     },
 *   })
 *
 * @summary
 *
 * Claim a gift card for a customer.
 */
exports.claimGiftCardWorkflow = (0, workflows_sdk_1.createWorkflow)("claim-gift-card", function (input) {
    const giftCardData = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card",
        fields: [
            "id",
            "code",
            "customer_id",
            "currency_code",
            "status",
            "store_credit_account.id",
            "store_credit_account.code",
        ],
        filters: { code: input.code },
    }).config({
        name: "gift-card-data",
    });
    const giftCard = (0, workflows_sdk_1.transform)({ giftCardData }, ({ giftCardData }) => {
        return giftCardData.data[0];
    });
    const customerData = (0, core_flows_1.useQueryGraphStep)({
        entity: "customer",
        fields: ["id", "email", "has_account"],
        filters: { id: input.customer_id },
    }).config({
        name: "customer-data",
    });
    const customer = (0, workflows_sdk_1.transform)({ customerData }, ({ customerData }) => {
        return customerData.data[0];
    });
    (0, exports.validateClaimGiftCardInputStep)({ giftCard, customer });
    const accountCode = (0, workflows_sdk_1.transform)({ giftCard }, ({ giftCard }) => {
        return giftCard.store_credit_account.code;
    });
    claim_store_credit_account_1.claimStoreCreditAccountWorkflow.runAsStep({
        input: {
            code: accountCode,
            customer_id: customer.id,
        },
    });
    return new workflows_sdk_1.WorkflowResponse(void 0);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2xhaW0tZ2lmdC1jYXJkLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL3dvcmtmbG93cy9naWZ0LWNhcmRzL3dvcmtmbG93cy9jbGFpbS1naWZ0LWNhcmQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkRBQTZEO0FBQzdELGtFQUFxRTtBQUNyRSwyRUFLZ0Q7QUFJaEQsd0dBQXlHO0FBZ0J6Rzs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FpQkc7QUFDVSxRQUFBLDhCQUE4QixHQUFHLElBQUEsMEJBQVUsRUFDdEQsZ0NBQWdDLEVBQ2hDLEtBQUssV0FBVyxJQUtmO0lBQ0MsTUFBTSxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsR0FBRyxJQUFJLENBQUE7SUFFbkMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxvQkFBb0IsRUFBRSxFQUFFLEVBQUUsQ0FBQztRQUN2QyxNQUFNLElBQUksbUJBQVcsQ0FDbkIsbUJBQVcsQ0FBQyxLQUFLLENBQUMsWUFBWSxFQUM5QixnREFBZ0QsQ0FDakQsQ0FBQTtJQUNILENBQUM7SUFFRCxJQUFJLENBQUMsUUFBUSxDQUFDLG9CQUFvQixDQUFDLElBQUksRUFBRSxDQUFDO1FBQ3hDLE1BQU0sSUFBSSxtQkFBVyxDQUNuQixtQkFBVyxDQUFDLEtBQUssQ0FBQyxZQUFZLEVBQzlCLHFEQUFxRCxDQUN0RCxDQUFBO0lBQ0gsQ0FBQztJQUVELElBQUksQ0FBQyxRQUFRLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDMUIsTUFBTSxJQUFJLG1CQUFXLENBQ25CLG1CQUFXLENBQUMsS0FBSyxDQUFDLFlBQVksRUFDOUIsc0RBQXNELENBQ3ZELENBQUE7SUFDSCxDQUFDO0FBQ0gsQ0FBQyxDQUNGLENBQUE7QUFDRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBcUJHO0FBQ1UsUUFBQSxxQkFBcUIsR0FBRyxJQUFBLDhCQUFjLEVBQ2pELGlCQUFpQixFQUNqQixVQUFVLEtBQWlDO0lBQ3pDLE1BQU0sWUFBWSxHQUFHLElBQUEsOEJBQWlCLEVBQUM7UUFDckMsTUFBTSxFQUFFLFdBQVc7UUFDbkIsTUFBTSxFQUFFO1lBQ04sSUFBSTtZQUNKLE1BQU07WUFDTixhQUFhO1lBQ2IsZUFBZTtZQUNmLFFBQVE7WUFDUix5QkFBeUI7WUFDekIsMkJBQTJCO1NBQzVCO1FBQ0QsT0FBTyxFQUFFLEVBQUUsSUFBSSxFQUFFLEtBQUssQ0FBQyxJQUFJLEVBQUU7S0FDOUIsQ0FBQyxDQUFDLE1BQU0sQ0FBQztRQUNSLElBQUksRUFBRSxnQkFBZ0I7S0FDdkIsQ0FBQyxDQUFBO0lBRUYsTUFBTSxRQUFRLEdBQUcsSUFBQSx5QkFBUyxFQUFDLEVBQUUsWUFBWSxFQUFFLEVBQUUsQ0FBQyxFQUFFLFlBQVksRUFBRSxFQUFFLEVBQUU7UUFDaEUsT0FBTyxZQUFZLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFBO0lBQzdCLENBQUMsQ0FBQyxDQUFBO0lBRUYsTUFBTSxZQUFZLEdBQUcsSUFBQSw4QkFBaUIsRUFBQztRQUNyQyxNQUFNLEVBQUUsVUFBVTtRQUNsQixNQUFNLEVBQUUsQ0FBQyxJQUFJLEVBQUUsT0FBTyxFQUFFLGFBQWEsQ0FBQztRQUN0QyxPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxDQUFDLFdBQVcsRUFBRTtLQUNuQyxDQUFDLENBQUMsTUFBTSxDQUFDO1FBQ1IsSUFBSSxFQUFFLGVBQWU7S0FDdEIsQ0FBQyxDQUFBO0lBRUYsTUFBTSxRQUFRLEdBQUcsSUFBQSx5QkFBUyxFQUFDLEVBQUUsWUFBWSxFQUFFLEVBQUUsQ0FBQyxFQUFFLFlBQVksRUFBRSxFQUFFLEVBQUU7UUFDaEUsT0FBTyxZQUFZLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFBO0lBQzdCLENBQUMsQ0FBQyxDQUFBO0lBRUYsSUFBQSxzQ0FBOEIsRUFBQyxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsQ0FBQyxDQUFBO0lBRXRELE1BQU0sV0FBVyxHQUFHLElBQUEseUJBQVMsRUFBQyxFQUFFLFFBQVEsRUFBRSxFQUFFLENBQUMsRUFBRSxRQUFRLEVBQUUsRUFBRSxFQUFFO1FBQzNELE9BQU8sUUFBUSxDQUFDLG9CQUFvQixDQUFDLElBQUksQ0FBQTtJQUMzQyxDQUFDLENBQUMsQ0FBQTtJQUVGLDREQUErQixDQUFDLFNBQVMsQ0FBQztRQUN4QyxLQUFLLEVBQUU7WUFDTCxJQUFJLEVBQUUsV0FBVztZQUNqQixXQUFXLEVBQUUsUUFBUSxDQUFDLEVBQUU7U0FDekI7S0FDRixDQUFDLENBQUE7SUFFRixPQUFPLElBQUksZ0NBQWdCLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQTtBQUNyQyxDQUFDLENBQ0YsQ0FBQSJ9