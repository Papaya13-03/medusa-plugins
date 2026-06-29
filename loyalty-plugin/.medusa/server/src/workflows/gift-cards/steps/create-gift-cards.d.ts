import { ModuleCreateGiftCard } from "../../../types";
/**
 * Data for creating one or more gift cards in the Loyalty module.
 */
export type CreateGiftCardsStepInput = ModuleCreateGiftCard[];
/**
 * This step creates gift cards. If no code is provided for
 * a gift card, a unique code is automatically generated. The step supports rollback
 * by deleting the created gift cards.
 *
 * @example
 * const data = createGiftCardsStep([
 *   {
 *     value: 100,
 *     currency_code: "usd",
 *     // other gift card properties...
 *   },
 * ])
 */
export declare const createGiftCardsStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<CreateGiftCardsStepInput, import("../../../types").ModuleGiftCard[]>;
