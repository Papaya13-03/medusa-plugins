"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const types_1 = require("../../../types");
const GET = async (req, res) => {
    const query = req.scope.resolve(utils_1.ContainerRegistrationKeys.QUERY);
    const storeCreditModule = req.scope.resolve(types_1.PluginModule.STORE_CREDIT);
    const { fields, pagination } = req.queryConfig;
    const { data: store_credit_accounts, metadata } = await query.graph({
        entity: "store_credit_account",
        fields,
        filters: {
            ...req.filterableFields,
            customer_id: req.auth_context.actor_id,
        },
        pagination: {
            ...pagination,
            skip: pagination.skip,
        },
    });
    const finalStoreCreditAccounts = [];
    for (const store_credit_account of store_credit_accounts) {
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3N0b3JlLWNyZWRpdC1hY2NvdW50cy9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFJQSwyREFBNEU7QUFDNUUsMENBTXdCO0FBRWpCLE1BQU0sR0FBRyxHQUFHLEtBQUssRUFDdEIsR0FBa0UsRUFDbEUsR0FBcUQsRUFDckQsRUFBRTtJQUNGLE1BQU0sS0FBSyxHQUFHLEdBQUcsQ0FBQyxLQUFLLENBQUMsT0FBTyxDQUFDLGlDQUF5QixDQUFDLEtBQUssQ0FBQyxDQUFDO0lBQ2pFLE1BQU0saUJBQWlCLEdBQUcsR0FBRyxDQUFDLEtBQUssQ0FBQyxPQUFPLENBQ3pDLG9CQUFZLENBQUMsWUFBWSxDQUMxQixDQUFDO0lBRUYsTUFBTSxFQUFFLE1BQU0sRUFBRSxVQUFVLEVBQUUsR0FBRyxHQUFHLENBQUMsV0FBVyxDQUFDO0lBQy9DLE1BQU0sRUFBRSxJQUFJLEVBQUUscUJBQXFCLEVBQUUsUUFBUSxFQUFFLEdBQUcsTUFBTSxLQUFLLENBQUMsS0FBSyxDQUFDO1FBQ2xFLE1BQU0sRUFBRSxzQkFBc0I7UUFDOUIsTUFBTTtRQUNOLE9BQU8sRUFBRTtZQUNQLEdBQUcsR0FBRyxDQUFDLGdCQUFnQjtZQUN2QixXQUFXLEVBQUUsR0FBRyxDQUFDLFlBQVksQ0FBQyxRQUFRO1NBQ3ZDO1FBQ0QsVUFBVSxFQUFFO1lBQ1YsR0FBRyxVQUFVO1lBQ2IsSUFBSSxFQUFFLFVBQVUsQ0FBQyxJQUFLO1NBQ3ZCO0tBQ0YsQ0FBQyxDQUFDO0lBRUgsTUFBTSx3QkFBd0IsR0FBOEIsRUFBRSxDQUFDO0lBRS9ELEtBQUssTUFBTSxvQkFBb0IsSUFBSSxxQkFBcUIsRUFBRSxDQUFDO1FBQ3pELE1BQU0sWUFBWSxHQUFHLE1BQU0saUJBQWlCLENBQUMsb0JBQW9CLENBQUM7WUFDaEUsVUFBVSxFQUFFLG9CQUFvQixDQUFDLEVBQUU7U0FDcEMsQ0FBQyxDQUFDO1FBRUgsd0JBQXdCLENBQUMsSUFBSSxDQUFDO1lBQzVCLEdBQUcsb0JBQW9CO1lBQ3ZCLEdBQUcsWUFBWTtTQUNoQixDQUFDLENBQUM7SUFDTCxDQUFDO0lBRUQsR0FBRyxDQUFDLElBQUksQ0FBQztRQUNQLHFCQUFxQixFQUFFLHdCQUF3QjtRQUMvQyxLQUFLLEVBQUUsUUFBUyxDQUFDLEtBQUs7UUFDdEIsTUFBTSxFQUFFLFFBQVMsQ0FBQyxJQUFJO1FBQ3RCLEtBQUssRUFBRSxRQUFTLENBQUMsSUFBSTtLQUN0QixDQUFDLENBQUM7QUFDTCxDQUFDLENBQUM7QUExQ1csUUFBQSxHQUFHLE9BMENkIn0=