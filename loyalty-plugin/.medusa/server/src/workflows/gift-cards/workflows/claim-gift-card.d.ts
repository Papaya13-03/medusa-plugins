import { CustomerDTO } from "@zjedene-medusa/framework/types";
import { ModuleGiftCard } from "../../../types";
/**
 * Input to claim a gift card for a customer.
 */
export type ClaimGiftCardWorkflowInput = {
    /**
     * The code of the gift card to claim.
     */
    code: string;
    /**
     * The ID of the customer claiming the gift card.
     */
    customer_id: string;
};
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
export declare const validateClaimGiftCardInputStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<{
    giftCard: ModuleGiftCard & {
        store_credit_account: {
            id: string;
            code: string;
        };
    };
    customer: CustomerDTO;
}, unknown>;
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
export declare const claimGiftCardWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<ClaimGiftCardWorkflowInput, undefined, []>;
