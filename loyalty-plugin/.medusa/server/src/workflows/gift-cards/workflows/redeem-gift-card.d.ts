import { ModuleGiftCard, ModuleStoreCreditAccount, RedeemGiftCardWorkflowInput } from "../../../types";
/**
 * Input to validate that a gift card is eligible for redemption.
 */
export interface ValidateGiftCardRedeemStepInput {
    /**
     * The gift card to validate.
     */
    giftCard: ModuleGiftCard;
    /**
     * The store credit account already linked to the gift card, if any.
     */
    giftCardStoreCreditAccount: ModuleStoreCreditAccount;
    /**
     * The original workflow input containing the gift card ID.
     */
    input: RedeemGiftCardWorkflowInput;
}
/**
 * This step validates that a gift card can be redeemed. It throws an error if the
 * gift card is already redeemed or already has an associated store credit account.
 *
 * @example
 * const data = validateGiftCardRedeemStep({
 *   giftCard: {
 *     id: "gc_123",
 *     status: GiftCardStatus.ACTIVE,
 *     // other gift card properties...
 *   },
 *   giftCardStoreCreditAccount: {
 *     id: "sca_123",
 *     balance: 100,
 *     // other store credit account properties...
 *   },
 *   input: { gift_card_id: "gc_123" },
 * })
 */
export declare const validateGiftCardRedeemStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<ValidateGiftCardRedeemStepInput, unknown>;
/**
 * This workflow redeems a gift card by creating an anonymous store credit account,
 * crediting it with the gift card's value, and marking the gift card as redeemed.
 * It throws an error if the gift card is already redeemed or already has an
 * associated store credit account.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around gift card redemption.
 *
 * @example
 * const { result } = await redeemGiftCardWorkflow(container)
 *   .run({
 *     input: {
 *       gift_card_id: "gc_123",
 *     },
 *   })
 *
 * @summary
 *
 * Redeem a gift card and create a backing store credit account.
 */
export declare const redeemGiftCardWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<RedeemGiftCardWorkflowInput, any, []>;
