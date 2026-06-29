"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGiftCardWorkflow = void 0;
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const delete_gift_cards_1 = require("../steps/delete-gift-cards");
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
exports.deleteGiftCardWorkflow = (0, workflows_sdk_1.createWorkflow)("delete-gift-card", function (input) {
    (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card",
        filters: { id: input.id },
        fields: ["id", "status"],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-gift-card-query" });
    (0, delete_gift_cards_1.deleteGiftCardsStep)({ id: [input.id] });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVsZXRlLWdpZnQtY2FyZC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy93b3JrZmxvd3MvZ2lmdC1jYXJkcy93b3JrZmxvd3MvZGVsZXRlLWdpZnQtY2FyZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSxrRUFBc0U7QUFDdEUsMkVBQXlFO0FBQ3pFLGtFQUFpRTtBQVlqRTs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FpQkc7QUFDVSxRQUFBLHNCQUFzQixHQUFHLElBQUEsOEJBQWMsRUFDbEQsa0JBQWtCLEVBQ2xCLFVBQVUsS0FBa0M7SUFDMUMsSUFBQSw4QkFBaUIsRUFBQztRQUNoQixNQUFNLEVBQUUsV0FBVztRQUNuQixPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxDQUFDLEVBQUUsRUFBRTtRQUN6QixNQUFNLEVBQUUsQ0FBQyxJQUFJLEVBQUUsUUFBUSxDQUFDO1FBQ3hCLE9BQU8sRUFBRSxFQUFFLGtCQUFrQixFQUFFLElBQUksRUFBRTtLQUN0QyxDQUFDLENBQUMsTUFBTSxDQUFDLEVBQUUsSUFBSSxFQUFFLHFCQUFxQixFQUFFLENBQUMsQ0FBQztJQUUzQyxJQUFBLHVDQUFtQixFQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsS0FBSyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQztBQUMxQyxDQUFDLENBQ0YsQ0FBQyJ9