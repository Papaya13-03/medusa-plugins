import { ModuleCreditStoreCreditAccount } from "../../../../src/types/store-credit";
/**
 * Input to credit a specific store credit account with an amount.
 */
export type CreditStoreCreditAccountWorkflowInput = ModuleCreditStoreCreditAccount;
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
export declare const creditStoreCreditAccountWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<ModuleCreditStoreCreditAccount, unknown, any[]>;
