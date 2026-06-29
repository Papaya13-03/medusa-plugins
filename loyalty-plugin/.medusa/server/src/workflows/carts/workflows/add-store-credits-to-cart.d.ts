import { PluginCartDTO } from "../../../../src/types/cart";
import { ModuleStoreCreditAccount } from "../../../types/store-credit";
/**
 * Input to validate that a customer's store credit account exists and has a positive balance.
 */
export interface ValidateCustomerStoreCreditAccountStepInput {
    /**
     * The customer's store credit account to validate.
     */
    storeCreditAccount: ModuleStoreCreditAccount;
}
/**
 * This step validates that a customer's store credit account exists and has a positive
 * balance. It throws an error if the account is not found or has no balance.
 *
 * @example
 * const data = validateCustomerStoreCreditAccountStep({
 *   storeCreditAccount: {
 *     id: "sca_123",
 *     balance: 100,
 *     // other store credit account properties...
 *   },
 * })
 */
export declare const validateCustomerStoreCreditAccountStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<ValidateCustomerStoreCreditAccountStepInput, unknown>;
/**
 * Input to validate that a cart is eligible for store credit usage.
 */
export interface ValidateCartStepInput {
    /**
     * The cart to validate.
     */
    cart: PluginCartDTO;
    /**
     * The workflow input containing the cart ID used in error messages.
     */
    input: {
        cart_id: string;
    };
}
/**
 * This step validates that a cart is eligible for store credit usage. It throws an
 * error if the cart is not found, does not have a customer, or does not have a
 * currency set.
 *
 * @example
 * const data = validateCartStep({
 *   cart: { ...cart, customer_id: "cust_123", currency_code: "usd" },
 *   input: { cart_id: "cart_123" },
 * })
 */
export declare const validateCartStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<ValidateCartStepInput, unknown>;
/**
 * Input to apply store credits to a cart.
 */
export interface AddStoreCreditsToCartWorkflowInput {
    /**
     * The ID of the cart to apply store credits to.
     */
    cart_id: string;
    /**
     * The amount of store credits to apply. If not provided, the full balance is applied.
     */
    amount?: number;
}
/**
 * This workflow applies store credits to a cart. It removes any existing store-credit
 * lines and creates a new credit line for the specified amount, or for the full store
 * credit balance if no amount is specified. The customer must be set on the cart and
 * have a store credit account in the cart's currency.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around applying store credits to carts.
 *
 * @example
 * const { result } = await addStoreCreditsToCartWorkflow(container)
 *   .run({
 *     input: {
 *       cart_id: "cart_123",
 *       amount: 50,
 *     },
 *   })
 *
 * @summary
 *
 * Apply store credits to a cart.
 */
export declare const addStoreCreditsToCartWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<AddStoreCreditsToCartWorkflowInput, import("@zjedene-medusa/framework/types").CartCreditLineDTO[], []>;
