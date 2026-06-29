"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.storeStoreCreditAccountMiddlewares = void 0;
const framework_1 = require("@zjedene-medusa/framework");
const query_config_1 = require("./query-config");
const validators_1 = require("./validators");
exports.storeStoreCreditAccountMiddlewares = [
    {
        method: "ALL",
        matcher: "/store/store-credit-accounts*",
        middlewares: [(0, framework_1.authenticate)("customer", ["session", "bearer"])],
    },
    {
        method: ["GET"],
        matcher: "/store/store-credit-accounts",
        middlewares: [
            (0, framework_1.validateAndTransformQuery)(validators_1.StoreGetStoreCreditAccountsParams, query_config_1.listStoreCreditAccountsTransformQueryConfig),
        ],
    },
    {
        method: ["GET"],
        matcher: "/store/store-credit-accounts/:id",
        middlewares: [
            (0, framework_1.validateAndTransformQuery)(validators_1.StoreGetStoreCreditAccountParams, query_config_1.retrieveStoreCreditAccountTransformQueryConfig),
        ],
    },
    {
        method: ["POST"],
        matcher: "/store/store-credit-accounts/claim",
        middlewares: [
            (0, framework_1.validateAndTransformBody)(validators_1.StoreClaimStoreCreditAccountParams),
            (0, framework_1.validateAndTransformQuery)(validators_1.StoreGetStoreCreditAccountParams, query_config_1.retrieveStoreCreditAccountTransformQueryConfig),
        ],
    },
];
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWlkZGxld2FyZXMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL3N0b3JlLWNyZWRpdC1hY2NvdW50cy9taWRkbGV3YXJlcy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSx5REFJbUM7QUFFbkMsaURBR3dCO0FBQ3hCLDZDQUlzQjtBQUVULFFBQUEsa0NBQWtDLEdBQXNCO0lBQ25FO1FBQ0UsTUFBTSxFQUFFLEtBQUs7UUFDYixPQUFPLEVBQUUsK0JBQStCO1FBQ3hDLFdBQVcsRUFBRSxDQUFDLElBQUEsd0JBQVksRUFBQyxVQUFVLEVBQUUsQ0FBQyxTQUFTLEVBQUUsUUFBUSxDQUFDLENBQUMsQ0FBQztLQUMvRDtJQUNEO1FBQ0UsTUFBTSxFQUFFLENBQUMsS0FBSyxDQUFDO1FBQ2YsT0FBTyxFQUFFLDhCQUE4QjtRQUN2QyxXQUFXLEVBQUU7WUFDWCxJQUFBLHFDQUF5QixFQUN2Qiw4Q0FBaUMsRUFDakMsMERBQTJDLENBQzVDO1NBQ0Y7S0FDRjtJQUNEO1FBQ0UsTUFBTSxFQUFFLENBQUMsS0FBSyxDQUFDO1FBQ2YsT0FBTyxFQUFFLGtDQUFrQztRQUMzQyxXQUFXLEVBQUU7WUFDWCxJQUFBLHFDQUF5QixFQUN2Qiw2Q0FBZ0MsRUFDaEMsNkRBQThDLENBQy9DO1NBQ0Y7S0FDRjtJQUNEO1FBQ0UsTUFBTSxFQUFFLENBQUMsTUFBTSxDQUFDO1FBQ2hCLE9BQU8sRUFBRSxvQ0FBb0M7UUFDN0MsV0FBVyxFQUFFO1lBQ1gsSUFBQSxvQ0FBd0IsRUFBQywrQ0FBa0MsQ0FBQztZQUM1RCxJQUFBLHFDQUF5QixFQUN2Qiw2Q0FBZ0MsRUFDaEMsNkRBQThDLENBQy9DO1NBQ0Y7S0FDRjtDQUNGLENBQUMifQ==