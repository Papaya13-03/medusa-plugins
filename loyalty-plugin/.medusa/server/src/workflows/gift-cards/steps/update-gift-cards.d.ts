import { ModuleUpdateGiftCard } from "../../../types";
/**
 * Data for updating one or more gift cards in the Loyalty module.
 */
export type UpdateGiftCardsStepInput = ModuleUpdateGiftCard[];
/**
 * This step updates gift cards. It stores the previous state of the gift cards
 * before the update to enable rollback.
 *
 * @example
 * const data = updateGiftCardsStep([
 *   {
 *     id: "gc_123",
 *     status: GiftCardStatus.REDEEMED,
 *     // other updatable gift card properties...
 *   },
 * ])
 */
export declare const updateGiftCardsStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<UpdateGiftCardsStepInput, import("../../../types").ModuleGiftCard[]>;
