import { ModuleGiftCard } from "../../../types/loyalty";
import { ModuleAccountStats } from "../../../types/store-credit";
/**
 * Input to retrieve the balance of gift cards from their associated store credit accounts.
 */
export interface RetrieveGiftCardsBalanceStepInput {
    /**
     * A map of gift card IDs to their associated store credit account IDs.
     */
    giftCardStoreCreditAccountMap: Record<string, string>;
    /**
     * The gift cards whose balances should be retrieved.
     */
    giftCards: ModuleGiftCard[];
}
/**
 * This step retrieves the balance of gift cards from their associated store credit accounts.
 * Returns a map of gift card codes to their account stats.
 *
 * @example
 * const data = retrieveGiftCardsBalanceStep({
 *   giftCards: [
 *     {
 *       id: "gc_123",
 *       code: "GC-XXXX",
 *       // other gift card properties...
 *     }
 *   ],
 *   giftCardStoreCreditAccountMap: { "gc_123": "sca_456" },
 * })
 */
export declare const retrieveGiftCardsBalanceStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<RetrieveGiftCardsBalanceStepInput, Record<string, ModuleAccountStats>>;
