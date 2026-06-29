import { ModuleGiftCard, ModuleUpdateGiftCard } from "../../../types";
/**
 * Data for updating one or more gift cards.
 */
export type UpdateGiftCardsWorkflowInput = ModuleUpdateGiftCard[];
/**
 * This workflow updates one or more gift cards.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around gift card updates.
 *
 * @example
 * const { result } = await updateGiftCardsWorkflow(container)
 *   .run({
 *     input: [
 *       {
 *         id: "gc_123",
 *         status: GiftCardStatus.REDEEMED,
 *         // other updatable gift card properties...
 *       },
 *     ],
 *   })
 *
 * @summary
 *
 * Update gift cards.
 */
export declare const updateGiftCardsWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<UpdateGiftCardsWorkflowInput, ModuleGiftCard[], []>;
