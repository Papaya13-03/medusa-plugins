"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.retrieveGiftCardsBalanceStep = void 0;
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const workflows_sdk_2 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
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
exports.retrieveGiftCardsBalanceStep = (0, workflows_sdk_2.createStep)("retrieve-gift-cards-balance", async function ({ giftCardStoreCreditAccountMap, giftCards, }, { container }) {
    const accountBalanceMap = {};
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    for (const giftCard of giftCards) {
        const giftCardBalance = await module.retrieveAccountStats({
            account_id: giftCardStoreCreditAccountMap[giftCard.id],
        });
        accountBalanceMap[giftCard.code] = giftCardBalance;
    }
    return new workflows_sdk_1.StepResponse(accountBalanceMap);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmV0cmlldmUtZ2lmdC1jYXJkLWJhbGFuY2UuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2dpZnQtY2FyZHMvc3RlcHMvcmV0cmlldmUtZ2lmdC1jYXJkLWJhbGFuY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkVBQXVFO0FBRXZFLDJFQUFxRTtBQUNyRSwwQ0FBOEM7QUFxQjlDOzs7Ozs7Ozs7Ozs7Ozs7R0FlRztBQUNVLFFBQUEsNEJBQTRCLEdBQUcsSUFBQSwwQkFBVSxFQUNwRCw2QkFBNkIsRUFDN0IsS0FBSyxXQUNILEVBQ0UsNkJBQTZCLEVBQzdCLFNBQVMsR0FDeUIsRUFDcEMsRUFBRSxTQUFTLEVBQUU7SUFFYixNQUFNLGlCQUFpQixHQUF1QyxFQUFFLENBQUM7SUFDakUsTUFBTSxNQUFNLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FDOUIsb0JBQVksQ0FBQyxZQUFZLENBQzFCLENBQUM7SUFFRixLQUFLLE1BQU0sUUFBUSxJQUFJLFNBQVMsRUFBRSxDQUFDO1FBQ2pDLE1BQU0sZUFBZSxHQUFHLE1BQU0sTUFBTSxDQUFDLG9CQUFvQixDQUFDO1lBQ3hELFVBQVUsRUFBRSw2QkFBNkIsQ0FBQyxRQUFRLENBQUMsRUFBRSxDQUFDO1NBQ3ZELENBQUMsQ0FBQztRQUVILGlCQUFpQixDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsR0FBRyxlQUFlLENBQUM7SUFDckQsQ0FBQztJQUVELE9BQU8sSUFBSSw0QkFBWSxDQUFDLGlCQUFpQixDQUFDLENBQUM7QUFDN0MsQ0FBQyxDQUNGLENBQUMifQ==