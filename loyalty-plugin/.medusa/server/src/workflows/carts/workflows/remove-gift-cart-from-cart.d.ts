import { PluginCartDTO } from "../../../types/cart";
import { ModuleGiftCard } from "../../../types/loyalty";
/**
 * Input to validate that a specific gift card is applied to a cart.
 */
export interface ValidateGiftCardInCartStepInput {
    /**
     * The cart to check, including its applied gift cards.
     */
    cart: PluginCartDTO;
    /**
     * The gift card to look for in the cart.
     */
    giftCard: ModuleGiftCard;
}
/**
 * This step validates that a gift card is present in a cart. It throws an error
 * if the gift card is not found in the cart's gift cards.
 *
 * @example
 * const data = validateGiftCardInCartStep({
 *   cart: {
 *     id: "cart_123",
 *     gift_cards: [
 *       {
 *         id: "gc_123",
 *         code: "GC-XXXX",
 *         // other gift card properties...
 *       }
 *     ],
 *     // other cart properties...
 *   },
 *   giftCard: { code: "GC-XXXX" },
 * })
 */
export declare const validateGiftCardInCartStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<ValidateGiftCardInCartStepInput, unknown>;
/**
 * Input to validate that a gift card code exists in a cart and that the gift card record is found.
 */
export interface ValidateGiftCardStepInput {
    /**
     * The cart to validate against, including its applied gift cards.
     */
    cart: PluginCartDTO;
    /**
     * The gift card record, or undefined if not found.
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
 * This step validates that a gift card code exists in the cart and that the gift card
 * itself exists. It throws an error if the gift card code is not in the cart or if
 * the gift card record is not found.
 *
 * @example
 * const data = validateGiftCardStep({
 *   cart: { ...cart, gift_cards: [{ code: "GC-XXXX" }] },
 *   giftCard: { code: "GC-XXXX" },
 *   input: { code: "GC-XXXX" },
 * })
 */
export declare const validateGiftCardStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<ValidateGiftCardStepInput, unknown>;
/**
 * Input to remove a gift card from a cart.
 */
export interface RemoveGiftCardFromCartWorkflowInput {
    /**
     * The code of the gift card to remove.
     */
    code: string;
    /**
     * The ID of the cart to remove the gift card from.
     */
    cart_id: string;
}
/**
 * This workflow removes a gift card from a cart by deleting its associated credit
 * lines, dismissing the links between the cart and the gift card, and refreshing
 * the cart items.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around removing gift cards from carts.
 *
 * @example
 * await removeGiftCardFromCartWorkflow(container)
 *   .run({
 *     input: {
 *       code: "GC-XXXX-XXXX",
 *       cart_id: "cart_123",
 *     },
 *   })
 *
 * @summary
 *
 * Remove a gift card from a cart.
 */
export declare const removeGiftCardFromCartWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<RemoveGiftCardFromCartWorkflowInput, unknown, any[]>;
