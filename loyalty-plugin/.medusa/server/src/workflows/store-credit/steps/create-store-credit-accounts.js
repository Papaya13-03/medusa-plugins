"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStoreCreditAccountsStep = void 0;
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
const utils_1 = require("@zjedene-medusa/framework/utils");
const code_generator_1 = require("../../../utils/code-generator");
/**
 * This step creates store credit accounts. If no code is provided, a unique code
 * prefixed with "SC" is automatically generated. The step supports rollback by
 * deleting the created accounts.
 *
 * @example
 * const data = createStoreCreditAccountsStep([
 *   {
 *     currency_code: "usd",
 *     customer_id: "cust_123",
 *   },
 * ])
 */
exports.createStoreCreditAccountsStep = (0, workflows_sdk_1.createStep)("create-store-credit-accounts", async (input, { container }) => {
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    for (const account of input) {
        if (!(0, utils_1.isPresent)(account.code)) {
            account.code = (0, code_generator_1.generateCode)("SC");
        }
    }
    const accounts = await module.createStoreCreditAccounts(input);
    return new workflows_sdk_1.StepResponse(accounts, accounts.map((gc) => gc.id));
}, async (ids, { container }) => {
    if (!ids?.length) {
        return;
    }
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    await module.deleteStoreCreditAccounts(ids);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlYXRlLXN0b3JlLWNyZWRpdC1hY2NvdW50cy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy93b3JrZmxvd3Mvc3RvcmUtY3JlZGl0L3N0ZXBzL2NyZWF0ZS1zdG9yZS1jcmVkaXQtYWNjb3VudHMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkVBQWlHO0FBQ2pHLDBDQUl3QjtBQUN4QiwyREFBNEQ7QUFFNUQsa0VBQTZEO0FBTzdEOzs7Ozs7Ozs7Ozs7R0FZRztBQUNVLFFBQUEsNkJBQTZCLEdBQUcsSUFBQSwwQkFBVSxFQUNyRCw4QkFBOEIsRUFDOUIsS0FBSyxFQUFFLEtBQXlDLEVBQUUsRUFBRSxTQUFTLEVBQUUsRUFBRSxFQUFFO0lBQ2pFLE1BQU0sTUFBTSxHQUFHLFNBQVMsQ0FBQyxPQUFPLENBQzlCLG9CQUFZLENBQUMsWUFBWSxDQUMxQixDQUFDO0lBRUYsS0FBSyxNQUFNLE9BQU8sSUFBSSxLQUFLLEVBQUUsQ0FBQztRQUM1QixJQUFJLENBQUMsSUFBQSxpQkFBUyxFQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDO1lBQzdCLE9BQU8sQ0FBQyxJQUFJLEdBQUcsSUFBQSw2QkFBWSxFQUFDLElBQUksQ0FBQyxDQUFDO1FBQ3BDLENBQUM7SUFDSCxDQUFDO0lBRUQsTUFBTSxRQUFRLEdBQUcsTUFBTSxNQUFNLENBQUMseUJBQXlCLENBQUMsS0FBSyxDQUFDLENBQUM7SUFFL0QsT0FBTyxJQUFJLDRCQUFZLENBQ3JCLFFBQVEsRUFDUixRQUFRLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQzVCLENBQUM7QUFDSixDQUFDLEVBQ0QsS0FBSyxFQUFFLEdBQUcsRUFBRSxFQUFFLFNBQVMsRUFBRSxFQUFFLEVBQUU7SUFDM0IsSUFBSSxDQUFDLEdBQUcsRUFBRSxNQUFNLEVBQUUsQ0FBQztRQUNqQixPQUFPO0lBQ1QsQ0FBQztJQUVELE1BQU0sTUFBTSxHQUFHLFNBQVMsQ0FBQyxPQUFPLENBQzlCLG9CQUFZLENBQUMsWUFBWSxDQUMxQixDQUFDO0lBRUYsTUFBTSxNQUFNLENBQUMseUJBQXlCLENBQUMsR0FBRyxDQUFDLENBQUM7QUFDOUMsQ0FBQyxDQUNGLENBQUMifQ==