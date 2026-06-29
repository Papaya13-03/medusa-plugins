"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminStoreCreditAccountMiddlewares = void 0;
const framework_1 = require("@zjedene-medusa/framework");
const query_config_1 = require("./query-config");
const validators_1 = require("./validators");
exports.adminStoreCreditAccountMiddlewares = [
    {
        method: ["GET"],
        matcher: "/admin/store-credit-accounts",
        middlewares: [
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetStoreCreditAccountsParams, query_config_1.listStoreCreditAccountsTransformQueryConfig),
        ],
    },
    {
        method: ["GET"],
        matcher: "/admin/store-credit-accounts/:id",
        middlewares: [
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetStoreCreditAccountsParams, query_config_1.retrieveStoreCreditAccountTransformQueryConfig),
        ],
    },
    {
        method: ["GET"],
        matcher: "/admin/store-credit-accounts/:id/transactions",
        middlewares: [
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetStoreCreditAccountTransactionsParams, query_config_1.listStoreCreditAccountTransactionsTransformQueryConfig),
        ],
    },
    {
        method: ["POST"],
        matcher: "/admin/store-credit-accounts/:id/credit",
        middlewares: [
            (0, framework_1.validateAndTransformBody)(validators_1.AdminCreditStoreCreditAccountParams),
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetStoreCreditAccountsParams, query_config_1.retrieveStoreCreditAccountTransformQueryConfig),
        ],
    },
    {
        method: ["POST"],
        matcher: "/admin/store-credit-accounts",
        middlewares: [
            (0, framework_1.validateAndTransformBody)(validators_1.AdminCreateStoreCreditAccount),
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetStoreCreditAccountsParams, query_config_1.retrieveStoreCreditAccountTransformQueryConfig),
        ],
    },
];
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWlkZGxld2FyZXMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2FkbWluL3N0b3JlLWNyZWRpdC1hY2NvdW50cy9taWRkbGV3YXJlcy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSx5REFHbUM7QUFFbkMsaURBSXdCO0FBQ3hCLDZDQUtzQjtBQUVULFFBQUEsa0NBQWtDLEdBQXNCO0lBQ25FO1FBQ0UsTUFBTSxFQUFFLENBQUMsS0FBSyxDQUFDO1FBQ2YsT0FBTyxFQUFFLDhCQUE4QjtRQUN2QyxXQUFXLEVBQUU7WUFDWCxJQUFBLHFDQUF5QixFQUN2Qiw4Q0FBaUMsRUFDakMsMERBQTJDLENBQzVDO1NBQ0Y7S0FDRjtJQUNEO1FBQ0UsTUFBTSxFQUFFLENBQUMsS0FBSyxDQUFDO1FBQ2YsT0FBTyxFQUFFLGtDQUFrQztRQUMzQyxXQUFXLEVBQUU7WUFDWCxJQUFBLHFDQUF5QixFQUN2Qiw4Q0FBaUMsRUFDakMsNkRBQThDLENBQy9DO1NBQ0Y7S0FDRjtJQUNEO1FBQ0UsTUFBTSxFQUFFLENBQUMsS0FBSyxDQUFDO1FBQ2YsT0FBTyxFQUFFLCtDQUErQztRQUN4RCxXQUFXLEVBQUU7WUFDWCxJQUFBLHFDQUF5QixFQUN2Qix5REFBNEMsRUFDNUMscUVBQXNELENBQ3ZEO1NBQ0Y7S0FDRjtJQUNEO1FBQ0UsTUFBTSxFQUFFLENBQUMsTUFBTSxDQUFDO1FBQ2hCLE9BQU8sRUFBRSx5Q0FBeUM7UUFDbEQsV0FBVyxFQUFFO1lBQ1gsSUFBQSxvQ0FBd0IsRUFBQyxnREFBbUMsQ0FBQztZQUM3RCxJQUFBLHFDQUF5QixFQUN2Qiw4Q0FBaUMsRUFDakMsNkRBQThDLENBQy9DO1NBQ0Y7S0FDRjtJQUNEO1FBQ0UsTUFBTSxFQUFFLENBQUMsTUFBTSxDQUFDO1FBQ2hCLE9BQU8sRUFBRSw4QkFBOEI7UUFDdkMsV0FBVyxFQUFFO1lBQ1gsSUFBQSxvQ0FBd0IsRUFBQywwQ0FBNkIsQ0FBQztZQUN2RCxJQUFBLHFDQUF5QixFQUN2Qiw4Q0FBaUMsRUFDakMsNkRBQThDLENBQy9DO1NBQ0Y7S0FDRjtDQUNGLENBQUMifQ==