"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGiftCardsStep = void 0;
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
/**
 * This step deletes gift cards by their IDs. The step supports rollback by
 * restoring the deleted gift cards.
 *
 * @example
 * const data = deleteGiftCardsStep({ id: ["gc_123"] })
 */
exports.deleteGiftCardsStep = (0, workflows_sdk_1.createStep)("delete-gift-cards", async function ({ id }, { container }) {
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    await module.deleteGiftCards({ id });
    return new workflows_sdk_1.StepResponse(id, id);
}, async (id, { container }) => {
    if (!id?.length) {
        return;
    }
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    await module.restoreGiftCards({ id });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVsZXRlLWdpZnQtY2FyZHMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2dpZnQtY2FyZHMvc3RlcHMvZGVsZXRlLWdpZnQtY2FyZHMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkVBQW1GO0FBQ25GLDBDQUE4QztBQVk5Qzs7Ozs7O0dBTUc7QUFDVSxRQUFBLG1CQUFtQixHQUFHLElBQUEsMEJBQVUsRUFDM0MsbUJBQW1CLEVBQ25CLEtBQUssV0FBVyxFQUFFLEVBQUUsRUFBNEIsRUFBRSxFQUFFLFNBQVMsRUFBRTtJQUM3RCxNQUFNLE1BQU0sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUFNLG9CQUFZLENBQUMsWUFBWSxDQUFDLENBQUM7SUFFakUsTUFBTSxNQUFNLENBQUMsZUFBZSxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsQ0FBQztJQUVyQyxPQUFPLElBQUksNEJBQVksQ0FBQyxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUM7QUFDbEMsQ0FBQyxFQUNELEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxTQUFTLEVBQUUsRUFBRSxFQUFFO0lBQzFCLElBQUksQ0FBQyxFQUFFLEVBQUUsTUFBTSxFQUFFLENBQUM7UUFDaEIsT0FBTztJQUNULENBQUM7SUFFRCxNQUFNLE1BQU0sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUFNLG9CQUFZLENBQUMsWUFBWSxDQUFDLENBQUM7SUFFakUsTUFBTSxNQUFNLENBQUMsZ0JBQWdCLENBQUMsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDO0FBQ3hDLENBQUMsQ0FDRixDQUFDIn0=