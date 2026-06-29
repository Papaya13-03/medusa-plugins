"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POST = exports.GET = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const types_1 = require("../../../types");
const create_store_credit_accounts_1 = require("../../../workflows/store-credit/workflows/create-store-credit-accounts");
const GET = async (req, res) => {
    const query = req.scope.resolve(utils_1.ContainerRegistrationKeys.QUERY);
    const storeCreditModule = req.scope.resolve(types_1.PluginModule.STORE_CREDIT);
    const { fields, pagination } = req.queryConfig;
    const { data: accounts, metadata } = await query.graph({
        entity: "store_credit_account",
        fields,
        filters: { ...req.filterableFields },
        pagination: {
            ...pagination,
            skip: pagination.skip,
        },
    });
    const finalStoreCreditAccounts = [];
    for (const store_credit_account of accounts) {
        const accountStats = await storeCreditModule.retrieveAccountStats({
            account_id: store_credit_account.id,
        });
        finalStoreCreditAccounts.push({
            ...store_credit_account,
            ...accountStats,
        });
    }
    res.json({
        store_credit_accounts: finalStoreCreditAccounts,
        count: metadata.count,
        offset: metadata.skip,
        limit: metadata.take,
    });
};
exports.GET = GET;
const POST = async (req, res) => {
    const query = req.scope.resolve(utils_1.ContainerRegistrationKeys.QUERY);
    const { result: [storeCreditAccount], } = await create_store_credit_accounts_1.createStoreCreditAccountsWorkflow.run({
        input: [{ ...req.validatedBody }],
        container: req.scope,
    });
    const { data: [store_credit_account], } = await query.graph({
        entity: "store_credit_accounts",
        fields: req.queryConfig.fields,
        filters: { id: storeCreditAccount.id },
    }, { throwIfKeyNotFound: true });
    res.json({ store_credit_account });
};
exports.POST = POST;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2FkbWluL3N0b3JlLWNyZWRpdC1hY2NvdW50cy9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFJQSwyREFBNEU7QUFDNUUsMENBUXdCO0FBQ3hCLHlIQUEySDtBQUVwSCxNQUFNLEdBQUcsR0FBRyxLQUFLLEVBQ3RCLEdBQWtFLEVBQ2xFLEdBQXFELEVBQ3JELEVBQUU7SUFDRixNQUFNLEtBQUssR0FBRyxHQUFHLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxpQ0FBeUIsQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUNqRSxNQUFNLGlCQUFpQixHQUFHLEdBQUcsQ0FBQyxLQUFLLENBQUMsT0FBTyxDQUN6QyxvQkFBWSxDQUFDLFlBQVksQ0FDMUIsQ0FBQztJQUVGLE1BQU0sRUFBRSxNQUFNLEVBQUUsVUFBVSxFQUFFLEdBQUcsR0FBRyxDQUFDLFdBQVcsQ0FBQztJQUMvQyxNQUFNLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsR0FBRyxNQUFNLEtBQUssQ0FBQyxLQUFLLENBQUM7UUFDckQsTUFBTSxFQUFFLHNCQUFzQjtRQUM5QixNQUFNO1FBQ04sT0FBTyxFQUFFLEVBQUUsR0FBRyxHQUFHLENBQUMsZ0JBQWdCLEVBQUU7UUFDcEMsVUFBVSxFQUFFO1lBQ1YsR0FBRyxVQUFVO1lBQ2IsSUFBSSxFQUFFLFVBQVUsQ0FBQyxJQUFLO1NBQ3ZCO0tBQ0YsQ0FBQyxDQUFDO0lBRUgsTUFBTSx3QkFBd0IsR0FBOEIsRUFBRSxDQUFDO0lBRS9ELEtBQUssTUFBTSxvQkFBb0IsSUFBSSxRQUFRLEVBQUUsQ0FBQztRQUM1QyxNQUFNLFlBQVksR0FBRyxNQUFNLGlCQUFpQixDQUFDLG9CQUFvQixDQUFDO1lBQ2hFLFVBQVUsRUFBRSxvQkFBb0IsQ0FBQyxFQUFFO1NBQ3BDLENBQUMsQ0FBQztRQUVILHdCQUF3QixDQUFDLElBQUksQ0FBQztZQUM1QixHQUFHLG9CQUFvQjtZQUN2QixHQUFHLFlBQVk7U0FDaEIsQ0FBQyxDQUFDO0lBQ0wsQ0FBQztJQUVELEdBQUcsQ0FBQyxJQUFJLENBQUM7UUFDUCxxQkFBcUIsRUFBRSx3QkFBd0I7UUFDL0MsS0FBSyxFQUFFLFFBQVMsQ0FBQyxLQUFLO1FBQ3RCLE1BQU0sRUFBRSxRQUFTLENBQUMsSUFBSTtRQUN0QixLQUFLLEVBQUUsUUFBUyxDQUFDLElBQUk7S0FDdEIsQ0FBQyxDQUFDO0FBQ0wsQ0FBQyxDQUFDO0FBdkNXLFFBQUEsR0FBRyxPQXVDZDtBQUVLLE1BQU0sSUFBSSxHQUFHLEtBQUssRUFDdkIsR0FBOEQsRUFDOUQsR0FBb0QsRUFDcEQsRUFBRTtJQUNGLE1BQU0sS0FBSyxHQUFHLEdBQUcsQ0FBQyxLQUFLLENBQUMsT0FBTyxDQUFDLGlDQUF5QixDQUFDLEtBQUssQ0FBQyxDQUFDO0lBRWpFLE1BQU0sRUFDSixNQUFNLEVBQUUsQ0FBQyxrQkFBa0IsQ0FBQyxHQUM3QixHQUFHLE1BQU0sZ0VBQWlDLENBQUMsR0FBRyxDQUFDO1FBQzlDLEtBQUssRUFBRSxDQUFDLEVBQUUsR0FBRyxHQUFHLENBQUMsYUFBYSxFQUFFLENBQUM7UUFDakMsU0FBUyxFQUFFLEdBQUcsQ0FBQyxLQUFLO0tBQ3JCLENBQUMsQ0FBQztJQUVILE1BQU0sRUFDSixJQUFJLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxHQUM3QixHQUFHLE1BQU0sS0FBSyxDQUFDLEtBQUssQ0FDbkI7UUFDRSxNQUFNLEVBQUUsdUJBQXVCO1FBQy9CLE1BQU0sRUFBRSxHQUFHLENBQUMsV0FBVyxDQUFDLE1BQU07UUFDOUIsT0FBTyxFQUFFLEVBQUUsRUFBRSxFQUFFLGtCQUFrQixDQUFDLEVBQUUsRUFBRTtLQUN2QyxFQUNELEVBQUUsa0JBQWtCLEVBQUUsSUFBSSxFQUFFLENBQzdCLENBQUM7SUFFRixHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsb0JBQW9CLEVBQUUsQ0FBQyxDQUFDO0FBQ3JDLENBQUMsQ0FBQztBQXpCVyxRQUFBLElBQUksUUF5QmYifQ==