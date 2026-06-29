"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateGiftCardsStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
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
exports.updateGiftCardsStep = (0, workflows_sdk_1.createStep)("update-gift-cards", async (data, { container }) => {
    const loyaltyModule = container.resolve(types_1.PluginModule.LOYALTY);
    const { selects, relations } = (0, utils_1.getSelectsAndRelationsFromObjectArray)(data);
    const dataBeforeUpdate = await loyaltyModule.listGiftCards({ id: data.map((d) => d.id) }, { relations, select: selects });
    const updatedGiftCards = await loyaltyModule.updateGiftCards(data);
    return new workflows_sdk_1.StepResponse(updatedGiftCards, {
        dataBeforeUpdate,
        selects,
        relations,
    });
}, async (revertInput, { container }) => {
    if (!revertInput) {
        return;
    }
    const { dataBeforeUpdate, selects, relations } = revertInput;
    const loyaltyModule = container.resolve(types_1.PluginModule.LOYALTY);
    const revertData = dataBeforeUpdate.map((data) => (0, utils_1.convertItemResponseToUpdateRequest)(data, selects, relations));
    if (revertData.length) {
        await loyaltyModule.updateGiftCards(revertData);
    }
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXBkYXRlLWdpZnQtY2FyZHMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2dpZnQtY2FyZHMvc3RlcHMvdXBkYXRlLWdpZnQtY2FyZHMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkRBR3lDO0FBQ3pDLDJFQUFtRjtBQUNuRiwwQ0FJd0I7QUFPeEI7Ozs7Ozs7Ozs7OztHQVlHO0FBQ1UsUUFBQSxtQkFBbUIsR0FBRyxJQUFBLDBCQUFVLEVBQzNDLG1CQUFtQixFQUNuQixLQUFLLEVBQUUsSUFBOEIsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUU7SUFDdEQsTUFBTSxhQUFhLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FDckMsb0JBQVksQ0FBQyxPQUFPLENBQ3JCLENBQUM7SUFDRixNQUFNLEVBQUUsT0FBTyxFQUFFLFNBQVMsRUFBRSxHQUFHLElBQUEsNkNBQXFDLEVBQUMsSUFBSSxDQUFDLENBQUM7SUFFM0UsTUFBTSxnQkFBZ0IsR0FBRyxNQUFNLGFBQWEsQ0FBQyxhQUFhLENBQ3hELEVBQUUsRUFBRSxFQUFFLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUM3QixFQUFFLFNBQVMsRUFBRSxNQUFNLEVBQUUsT0FBTyxFQUFFLENBQy9CLENBQUM7SUFFRixNQUFNLGdCQUFnQixHQUFHLE1BQU0sYUFBYSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUVuRSxPQUFPLElBQUksNEJBQVksQ0FBQyxnQkFBZ0IsRUFBRTtRQUN4QyxnQkFBZ0I7UUFDaEIsT0FBTztRQUNQLFNBQVM7S0FDVixDQUFDLENBQUM7QUFDTCxDQUFDLEVBQ0QsS0FBSyxFQUFFLFdBQVcsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUU7SUFDbkMsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQ2pCLE9BQU87SUFDVCxDQUFDO0lBRUQsTUFBTSxFQUFFLGdCQUFnQixFQUFFLE9BQU8sRUFBRSxTQUFTLEVBQUUsR0FBRyxXQUFXLENBQUM7SUFDN0QsTUFBTSxhQUFhLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FDckMsb0JBQVksQ0FBQyxPQUFPLENBQ3JCLENBQUM7SUFFRixNQUFNLFVBQVUsR0FBRyxnQkFBZ0IsQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLEVBQUUsRUFBRSxDQUMvQyxJQUFBLDBDQUFrQyxFQUFDLElBQUksRUFBRSxPQUFPLEVBQUUsU0FBUyxDQUFDLENBQzdELENBQUM7SUFFRixJQUFJLFVBQVUsQ0FBQyxNQUFNLEVBQUUsQ0FBQztRQUN0QixNQUFNLGFBQWEsQ0FBQyxlQUFlLENBQUMsVUFBVSxDQUFDLENBQUM7SUFDbEQsQ0FBQztBQUNILENBQUMsQ0FDRixDQUFDIn0=