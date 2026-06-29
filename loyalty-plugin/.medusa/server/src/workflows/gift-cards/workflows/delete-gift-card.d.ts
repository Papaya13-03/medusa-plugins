/**
 * The data to delete a gift card.
 */
export interface DeleteGiftCardWorkflowInput {
    /**
     * The ID of the gift card to delete.
     */
    id: string;
}
/**
 * This workflow deletes a gift card by its ID.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around gift card deletion.
 *
 * @example
 * await deleteGiftCardWorkflow(container)
 *   .run({
 *     input: {
 *       id: "gc_123",
 *     },
 *   })
 *
 * @summary
 *
 * Delete a gift card.
 */
export declare const deleteGiftCardWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<DeleteGiftCardWorkflowInput, unknown, any[]>;
