import { CustomerDTO } from "@zjedene-medusa/framework/types";
import { ModuleStoreCreditAccount } from "../../../types";
/**
 * Input to claim an anonymous store credit account for a customer.
 */
export type ClaimStoreCreditAccountWorkflowInput = {
    /**
     * The code of the anonymous store credit account to claim.
     */
    code: string;
    /**
     * The ID of the customer claiming the store credit account.
     */
    customer_id: string;
};
/**
 * Input to validate that a store credit account claim request is valid.
 */
export interface ValidateClaimStoreCreditAccountInputStepInput {
    /**
     * The claim request to validate.
     */
    input: ClaimStoreCreditAccountWorkflowInput;
    /**
     * The customer attempting to claim the store credit account.
     */
    customer: CustomerDTO;
}
/**
 * This step validates the input for claiming a store credit account. It throws an
 * error if the code or customer ID is missing, or if the customer does not have a
 * registered account.
 *
 * @example
 * const data = validateClaimStoreCreditAccountInputStep({
 *   input: { code: "SC-XXXX", customer_id: "cust_123" },
 *   customer: {
 *     has_account: true
 *     // other customer properties...
 *   },
 * })
 */
export declare const validateClaimStoreCreditAccountInputStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<ValidateClaimStoreCreditAccountInputStepInput, unknown>;
/**
 * This step validates that the source store credit account can be claimed by the customer. It checks that
 * the source account is not already owned by the customer, that it does not belong to another customer, and
 * that it has a balance greater than 0. It throws an error if any of these conditions are not met.
 *
 * @example
 * validateSourceStoreCreditAccountsStep({
 *   sourceStoreCreditAccount: {
 *     id: "sca_123",
 *     customer_id: null,
 *     balance: 1000,
 *     // other store credit account properties...
 *   },
 *   targetStoreCreditAccount: {
 *     id: "sca_456",
 *     customer_id: "cust_123",
 *     balance: 500,
 *     // other store credit account properties...
 *   },
 * })
 */
export declare const validateSourceStoreCreditAccountsStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<{
    sourceStoreCreditAccount: ModuleStoreCreditAccount;
    targetStoreCreditAccount: ModuleStoreCreditAccount;
}, unknown>;
/**
 * This workflow claims an anonymous store credit account for a customer. It transfers
 * the balance from the source account (identified by code) to the customer's store credit
 * account in the same currency. If the customer does not have an account in that currency,
 * a new one is created. The customer must have a registered account to claim.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around claiming store credit accounts.
 *
 * @example
 * await claimStoreCreditAccountWorkflow(container)
 *   .run({
 *     input: {
 *       code: "SC-XXXX-XXXX",
 *       customer_id: "cust_123",
 *     },
 *   })
 *
 * @summary
 *
 * Claim an anonymous store credit account for a customer.
 */
export declare const claimStoreCreditAccountWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<ClaimStoreCreditAccountWorkflowInput, undefined, []>;
