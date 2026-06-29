"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createGiftCardsWorkflow = void 0;
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const create_gift_cards_1 = require("../steps/create-gift-cards");
const create_store_credit_accounts_1 = require("../../store-credit/steps/create-store-credit-accounts");
const types_1 = require("../../../types");
const credit_accounts_1 = require("../../store-credit/workflows/credit-accounts");
const update_gift_cards_1 = require("./update-gift-cards");
/**
 * This workflow creates gift cards and automatically sets up their backing store credit accounts.
 * It creates the gift cards, generates anonymous store credit accounts linked to each gift card,
 * credits the accounts with the gift card values, and marks the gift cards as redeemed.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around gift card creation.
 *
 * @example
 * const { result } = await createGiftCardsWorkflow(container)
 *   .run({
 *     input: [
 *       {
 *         code: "GC-XXXX-XXXX",
 *         value: 100,
 *         currency_code: "usd",
 *         expires_at: null,
 *         reference: "order",
 *         reference_id: "order_123",
 *         line_item_id: "li_123",
 *         customer_id: "cust_123",
 *         metadata: { custom_key: "custom_value" },
 *       },
 *     ],
 *   })
 *
 * @summary
 *
 * Create gift cards with backing store credit accounts.
 */
exports.createGiftCardsWorkflow = (0, workflows_sdk_1.createWorkflow)("create-gift-cards", function (input) {
    const giftCards = (0, create_gift_cards_1.createGiftCardsStep)(input);
    /**
     * Create anonymous credit accounts for the gift cards and link them
     */
    const storeCreditAccontCurrencies = (0, workflows_sdk_1.transform)({ giftCards }, ({ giftCards }) => {
        return giftCards.map((giftCard) => ({
            currency_code: giftCard.currency_code,
        }));
    });
    const createdStoreCreditAccounts = (0, create_store_credit_accounts_1.createStoreCreditAccountsStep)(storeCreditAccontCurrencies);
    const linkToCreate = (0, workflows_sdk_1.transform)({ giftCards, createdStoreCreditAccounts }, ({ giftCards, createdStoreCreditAccounts }) => giftCards.map((giftCard, index) => ({
        [types_1.PluginModule.LOYALTY]: { gift_card_id: giftCard.id },
        [types_1.PluginModule.STORE_CREDIT]: {
            store_credit_account_id: createdStoreCreditAccounts[index].id,
        },
    })));
    core_flows_1.createLinksWorkflow.runAsStep({ input: linkToCreate });
    /**
     * Credit the accounts with the GC value
     */
    const creditAccountsInput = (0, workflows_sdk_1.transform)({ giftCards, createdStoreCreditAccounts }, ({ giftCards, createdStoreCreditAccounts }) => {
        return giftCards.map((giftCard, index) => ({
            account_id: createdStoreCreditAccounts[index].id,
            amount: giftCard.value,
            note: "Gift card redemption",
            reference: "gift_card",
            reference_id: giftCard.id,
        }));
    });
    credit_accounts_1.creditAccountsWorkflow.runAsStep({
        input: creditAccountsInput,
    });
    /**
     * Mark the gift cards as redeemed
     */
    const updateGiftCardsInput = (0, workflows_sdk_1.transform)({ giftCards }, ({ giftCards }) => {
        return giftCards.map((giftCard, index) => ({
            id: giftCard.id,
            status: types_1.GiftCardStatus.REDEEMED,
        }));
    });
    update_gift_cards_1.updateGiftCardsWorkflow.runAsStep({
        input: updateGiftCardsInput,
    });
    return new workflows_sdk_1.WorkflowResponse(giftCards);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlYXRlLWdpZnQtY2FyZHMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2dpZnQtY2FyZHMvd29ya2Zsb3dzL2NyZWF0ZS1naWZ0LWNhcmRzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLDJFQUlpRDtBQUNqRCxrRUFBd0U7QUFFeEUsa0VBQWlFO0FBQ2pFLHdHQUFzRztBQUN0RywwQ0FJd0I7QUFDeEIsa0ZBQXNGO0FBQ3RGLDJEQUE4RDtBQU85RDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0E2Qkc7QUFDVSxRQUFBLHVCQUF1QixHQUFHLElBQUEsOEJBQWMsRUFDbkQsbUJBQW1CLEVBQ25CLFVBQVUsS0FBbUM7SUFDM0MsTUFBTSxTQUFTLEdBQUcsSUFBQSx1Q0FBbUIsRUFBQyxLQUFLLENBQUMsQ0FBQztJQUU3Qzs7T0FFRztJQUVILE1BQU0sMkJBQTJCLEdBQUcsSUFBQSx5QkFBUyxFQUMzQyxFQUFFLFNBQVMsRUFBRSxFQUNiLENBQUMsRUFBRSxTQUFTLEVBQUUsRUFBRSxFQUFFO1FBQ2hCLE9BQU8sU0FBUyxDQUFDLEdBQUcsQ0FBQyxDQUFDLFFBQVEsRUFBRSxFQUFFLENBQUMsQ0FBQztZQUNsQyxhQUFhLEVBQUUsUUFBUSxDQUFDLGFBQWE7U0FDdEMsQ0FBQyxDQUFDLENBQUM7SUFDTixDQUFDLENBQ0YsQ0FBQztJQUVGLE1BQU0sMEJBQTBCLEdBQUcsSUFBQSw0REFBNkIsRUFDOUQsMkJBQTJCLENBQzVCLENBQUM7SUFFRixNQUFNLFlBQVksR0FBRyxJQUFBLHlCQUFTLEVBQzVCLEVBQUUsU0FBUyxFQUFFLDBCQUEwQixFQUFFLEVBQ3pDLENBQUMsRUFBRSxTQUFTLEVBQUUsMEJBQTBCLEVBQUUsRUFBRSxFQUFFLENBQzVDLFNBQVMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxRQUFRLEVBQUUsS0FBSyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQ2xDLENBQUMsb0JBQVksQ0FBQyxPQUFPLENBQUMsRUFBRSxFQUFFLFlBQVksRUFBRSxRQUFRLENBQUMsRUFBRSxFQUFFO1FBQ3JELENBQUMsb0JBQVksQ0FBQyxZQUFZLENBQUMsRUFBRTtZQUMzQix1QkFBdUIsRUFBRSwwQkFBMEIsQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFO1NBQzlEO0tBQ0YsQ0FBQyxDQUFDLENBQ04sQ0FBQztJQUVGLGdDQUFtQixDQUFDLFNBQVMsQ0FBQyxFQUFFLEtBQUssRUFBRSxZQUFZLEVBQUUsQ0FBQyxDQUFDO0lBRXZEOztPQUVHO0lBRUgsTUFBTSxtQkFBbUIsR0FBRyxJQUFBLHlCQUFTLEVBQ25DLEVBQUUsU0FBUyxFQUFFLDBCQUEwQixFQUFFLEVBQ3pDLENBQUMsRUFBRSxTQUFTLEVBQUUsMEJBQTBCLEVBQUUsRUFBRSxFQUFFO1FBQzVDLE9BQU8sU0FBUyxDQUFDLEdBQUcsQ0FBQyxDQUFDLFFBQVEsRUFBRSxLQUFLLEVBQUUsRUFBRSxDQUFDLENBQUM7WUFDekMsVUFBVSxFQUFFLDBCQUEwQixDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUU7WUFDaEQsTUFBTSxFQUFFLFFBQVEsQ0FBQyxLQUFLO1lBQ3RCLElBQUksRUFBRSxzQkFBc0I7WUFDNUIsU0FBUyxFQUFFLFdBQVc7WUFDdEIsWUFBWSxFQUFFLFFBQVEsQ0FBQyxFQUFFO1NBQzFCLENBQUMsQ0FBQyxDQUFDO0lBQ04sQ0FBQyxDQUNGLENBQUM7SUFFRix3Q0FBc0IsQ0FBQyxTQUFTLENBQUM7UUFDL0IsS0FBSyxFQUFFLG1CQUFtQjtLQUMzQixDQUFDLENBQUM7SUFFSDs7T0FFRztJQUVILE1BQU0sb0JBQW9CLEdBQUcsSUFBQSx5QkFBUyxFQUFDLEVBQUUsU0FBUyxFQUFFLEVBQUUsQ0FBQyxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUU7UUFDdEUsT0FBTyxTQUFTLENBQUMsR0FBRyxDQUFDLENBQUMsUUFBUSxFQUFFLEtBQUssRUFBRSxFQUFFLENBQUMsQ0FBQztZQUN6QyxFQUFFLEVBQUUsUUFBUSxDQUFDLEVBQUU7WUFDZixNQUFNLEVBQUUsc0JBQWMsQ0FBQyxRQUFRO1NBQ2hDLENBQUMsQ0FBQyxDQUFDO0lBQ04sQ0FBQyxDQUFDLENBQUM7SUFFSCwyQ0FBdUIsQ0FBQyxTQUFTLENBQUM7UUFDaEMsS0FBSyxFQUFFLG9CQUFvQjtLQUM1QixDQUFDLENBQUM7SUFFSCxPQUFPLElBQUksZ0NBQWdCLENBQUMsU0FBUyxDQUFDLENBQUM7QUFDekMsQ0FBQyxDQUNGLENBQUMifQ==