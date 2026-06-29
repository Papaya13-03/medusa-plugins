"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createGiftCardsStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
const code_generator_1 = require("../../../utils/code-generator");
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
exports.createGiftCardsStep = (0, workflows_sdk_1.createStep)("create-gift-cards", async (input, { container }) => {
    const module = container.resolve(types_1.PluginModule.LOYALTY);
    for (const giftCard of input) {
        if (!(0, utils_1.isPresent)(giftCard.code)) {
            giftCard.code = (0, code_generator_1.generateCode)();
        }
    }
    const giftCards = await module.createGiftCards(input);
    return new workflows_sdk_1.StepResponse(giftCards, giftCards.map((gc) => gc.id));
}, async (ids, { container }) => {
    if (!ids?.length) {
        return;
    }
    const module = container.resolve(types_1.PluginModule.LOYALTY);
    await module.deleteGiftCards(ids);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlYXRlLWdpZnQtY2FyZHMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2dpZnQtY2FyZHMvc3RlcHMvY3JlYXRlLWdpZnQtY2FyZHMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkRBQTREO0FBQzVELDJFQUFtRjtBQUNuRiwwQ0FJd0I7QUFDeEIsa0VBQTZEO0FBTzdEOzs7Ozs7Ozs7Ozs7O0dBYUc7QUFDVSxRQUFBLG1CQUFtQixHQUFHLElBQUEsMEJBQVUsRUFDM0MsbUJBQW1CLEVBQ25CLEtBQUssRUFBRSxLQUErQixFQUFFLEVBQUUsU0FBUyxFQUFFLEVBQUUsRUFBRTtJQUN2RCxNQUFNLE1BQU0sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUM5QixvQkFBWSxDQUFDLE9BQU8sQ0FDckIsQ0FBQztJQUVGLEtBQUssTUFBTSxRQUFRLElBQUksS0FBSyxFQUFFLENBQUM7UUFDN0IsSUFBSSxDQUFDLElBQUEsaUJBQVMsRUFBQyxRQUFRLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQztZQUM5QixRQUFRLENBQUMsSUFBSSxHQUFHLElBQUEsNkJBQVksR0FBRSxDQUFDO1FBQ2pDLENBQUM7SUFDSCxDQUFDO0lBRUQsTUFBTSxTQUFTLEdBQUcsTUFBTSxNQUFNLENBQUMsZUFBZSxDQUFDLEtBQUssQ0FBQyxDQUFDO0lBRXRELE9BQU8sSUFBSSw0QkFBWSxDQUNyQixTQUFTLEVBQ1QsU0FBUyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUM3QixDQUFDO0FBQ0osQ0FBQyxFQUNELEtBQUssRUFBRSxHQUFHLEVBQUUsRUFBRSxTQUFTLEVBQUUsRUFBRSxFQUFFO0lBQzNCLElBQUksQ0FBQyxHQUFHLEVBQUUsTUFBTSxFQUFFLENBQUM7UUFDakIsT0FBTztJQUNULENBQUM7SUFFRCxNQUFNLE1BQU0sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUM5QixvQkFBWSxDQUFDLE9BQU8sQ0FDckIsQ0FBQztJQUVGLE1BQU0sTUFBTSxDQUFDLGVBQWUsQ0FBQyxHQUFHLENBQUMsQ0FBQztBQUNwQyxDQUFDLENBQ0YsQ0FBQyJ9