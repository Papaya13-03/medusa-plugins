import { PluginCartDTO } from "../../../types/cart";
import { ModuleGiftCard } from "../../../types/loyalty";
import { ModuleAccountStats, ModuleStoreCreditAccount } from "../../../types/store-credit";
/**
 * Input to retrieve the balance of a single gift card from its associated store credit account.
 */
export interface RetrieveGiftCardBalanceStepInput {
    /**
     * The store credit account linked to the gift card.
     */
    storeCreditAccount: ModuleStoreCreditAccount;
    /**
     * The gift card whose balance should be retrieved.
     */
    giftCard: ModuleGiftCard;
}
/**
 * This step retrieves the balance of a single gift card from its associated store
 * credit account. Returns a map of the gift card code to its account stats.
 *
 * @example
 * const data = retrieveGiftCardBalanceStep({
 *   storeCreditAccount: {
 *     id: "sca_123",
 *     balance: 100,
 *     // other store credit account properties...
 *   },
 *   giftCard: {
 *     id: "gc_123",
 *     code: "GC-XXXX",
 *     // other gift card properties...
 *   },
 * })
 */
export declare const retrieveGiftCardBalanceStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<RetrieveGiftCardBalanceStepInput, Record<string, ModuleAccountStats>>;
/**
 * Input to validate that a gift card exists.
 */
export interface ValidateGiftCardExistsStepInput {
    /**
     * The gift card to validate, or undefined if not found.
     */
    giftCard: ModuleGiftCard;
    /**
     * The lookup input containing the gift card code.
     */
    input: {
        code: string;
    };
}
/**
 * Input to validate that gift cards can be added to a cart.
 */
export interface ValidateCartGiftCardStepInput {
    /**
     * The cart to validate against, including its currently applied gift cards.
     */
    cart: PluginCartDTO;
    /**
     * The gift cards to apply to the cart.
     */
    giftCards: ModuleGiftCard[];
}
/**
 * This step validates that gift cards can be added to a cart. It throws an error
 * if a gift card is already applied to the cart or if the gift card currency does
 * not match the cart's currency.
 *
 * @example
 * const data = validateCartGiftCardStep({
 *   cart: {
 *     id: "cart_123",
 *     gift_cards: [
 *       { code: "GC-XXXX-XXXX" },
 *       // other gift cards applied to the cart...
 *     ],
 *     currency_code: "usd",
 *     // other cart properties...
 *   },
 *   giftCards: [...],
 * })
 */
export declare const validateCartGiftCardStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<ValidateCartGiftCardStepInput, unknown>;
/**
 * Input to apply a gift card to a cart.
 */
export interface AddGiftCardToCartWorkflowInput {
    /**
     * The code of the gift card to apply.
     */
    code: string;
    /**
     * The ID of the cart to apply the gift card to.
     */
    cart_id: string;
}
/**
 * This workflow applies a gift card to a cart by creating a credit line for the
 * gift card's balance and linking the gift card to the cart. It validates that
 * the gift card exists, has sufficient balance, and can be applied to the cart.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around adding gift cards to carts.
 *
 * @example
 * const { result } = await addGiftCardToCartWorkflow(container)
 *   .run({
 *     input: {
 *       code: "GC-XXXX-XXXX",
 *       cart_id: "cart_123",
 *     },
 *   })
 *
 * @summary
 *
 * Apply a gift card to a cart.
 */
export declare const addGiftCardToCartWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<AddGiftCardToCartWorkflowInput, import("@zjedene-medusa/framework/types").CartCreditLineDTO[], []>;
