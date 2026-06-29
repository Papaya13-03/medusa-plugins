import { ModuleCreateStoreCreditAccount } from "../../../types/store-credit";
/**
 * This step validates the input for creating store credit accounts. It throws an
 * error if no input is provided or if any entry is missing a currency code.
 *
 * @example
 * const data = validateStoreCreditAccountInputStep([
 *   { customer_id: "cust_123", currency_code: "usd" },
 * ])
 */
export declare const validateStoreCreditAccountInputStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<ModuleCreateStoreCreditAccount[], unknown>;
/**
 * Data for creating a store credit account for a customer.
 */
export type CreateStoreCreditAccountsWorkflowInput = {
    /**
     * An optional code for the store credit account. If not provided, one is auto-generated.
     */
    code?: string;
    /**
     * The ID of the customer who owns the store credit account.
     */
    customer_id: string;
    /**
     * The currency of the store credit account.
     */
    currency_code: string;
}[];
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
export declare const createStoreCreditAccountsWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<CreateStoreCreditAccountsWorkflowInput, import("../../../types/store-credit").ModuleStoreCreditAccount[], []>;
