"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateGiftCardsWorkflow = void 0;
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const update_gift_cards_1 = require("../steps/update-gift-cards");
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
exports.updateGiftCardsWorkflow = (0, workflows_sdk_1.createWorkflow)("update-gift-cards-workflow", function (input) {
    return new workflows_sdk_1.WorkflowResponse((0, update_gift_cards_1.updateGiftCardsStep)(input));
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXBkYXRlLWdpZnQtY2FyZHMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2dpZnQtY2FyZHMvd29ya2Zsb3dzL3VwZGF0ZS1naWZ0LWNhcmRzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLDJFQUEyRjtBQUUzRixrRUFBaUU7QUFPakU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQXFCRztBQUNVLFFBQUEsdUJBQXVCLEdBQUcsSUFBQSw4QkFBYyxFQUNuRCw0QkFBNEIsRUFDNUIsVUFBVSxLQUFtQztJQUMzQyxPQUFPLElBQUksZ0NBQWdCLENBQUMsSUFBQSx1Q0FBbUIsRUFBQyxLQUFLLENBQUMsQ0FBQyxDQUFDO0FBQzFELENBQUMsQ0FDRixDQUFDIn0=