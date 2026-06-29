"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POST = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const claim_store_credit_account_1 = require("../../../../workflows/store-credit/workflows/claim-store-credit-account");
const POST = async (req, res) => {
    const graph = req.scope.resolve(utils_1.ContainerRegistrationKeys.QUERY);
    await claim_store_credit_account_1.claimStoreCreditAccountWorkflow.run({
        input: {
            code: req.body.code,
            customer_id: req.auth_context.actor_id,
        },
        container: req.scope,
    });
    const storeCreditAccount = await graph.graph({
        entity: "store_credit_account",
        fields: ["id", "code", "customer_id", "currency_code", "balance"],
        filters: { code: req.body.code },
    });
    res.json({
        store_credit_account: storeCreditAccount.data[0],
    });
};
exports.POST = POST;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3N0b3JlLWNyZWRpdC1hY2NvdW50cy9jbGFpbS9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFJQSwyREFBNEU7QUFLNUUsd0hBQTBIO0FBRW5ILE1BQU0sSUFBSSxHQUFHLEtBQUssRUFDdkIsR0FBbUUsRUFDbkUsR0FBeUQsRUFDekQsRUFBRTtJQUNGLE1BQU0sS0FBSyxHQUFHLEdBQUcsQ0FBQyxLQUFLLENBQUMsT0FBTyxDQUFDLGlDQUF5QixDQUFDLEtBQUssQ0FBQyxDQUFDO0lBRWpFLE1BQU0sNERBQStCLENBQUMsR0FBRyxDQUFDO1FBQ3hDLEtBQUssRUFBRTtZQUNMLElBQUksRUFBRSxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUk7WUFDbkIsV0FBVyxFQUFFLEdBQUcsQ0FBQyxZQUFZLENBQUMsUUFBUTtTQUN2QztRQUNELFNBQVMsRUFBRSxHQUFHLENBQUMsS0FBSztLQUNyQixDQUFDLENBQUM7SUFFSCxNQUFNLGtCQUFrQixHQUFHLE1BQU0sS0FBSyxDQUFDLEtBQUssQ0FBQztRQUMzQyxNQUFNLEVBQUUsc0JBQXNCO1FBQzlCLE1BQU0sRUFBRSxDQUFDLElBQUksRUFBRSxNQUFNLEVBQUUsYUFBYSxFQUFFLGVBQWUsRUFBRSxTQUFTLENBQUM7UUFDakUsT0FBTyxFQUFFLEVBQUUsSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFO0tBQ2pDLENBQUMsQ0FBQztJQUVILEdBQUcsQ0FBQyxJQUFJLENBQUM7UUFDUCxvQkFBb0IsRUFBRSxrQkFBa0IsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDO0tBQ2pELENBQUMsQ0FBQztBQUNMLENBQUMsQ0FBQztBQXZCVyxRQUFBLElBQUksUUF1QmYifQ==