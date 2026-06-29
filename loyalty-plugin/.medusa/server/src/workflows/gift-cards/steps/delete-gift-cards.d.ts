/**
 * Input to delete gift cards by their IDs.
 */
export interface DeleteGiftCardsStepInput {
    /**
     * The IDs of the gift cards to delete.
     */
    id: string[];
}
/**
 * This step deletes gift cards by their IDs. The step supports rollback by
 * restoring the deleted gift cards.
 *
 * @example
 * const data = deleteGiftCardsStep({ id: ["gc_123"] })
 */
export declare const deleteGiftCardsStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<DeleteGiftCardsStepInput, string[]>;
