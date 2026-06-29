"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminGiftCardMiddlewares = void 0;
const framework_1 = require("@zjedene-medusa/framework");
const query_config_1 = require("./query-config");
const validators_1 = require("./validators");
exports.adminGiftCardMiddlewares = [
    {
        method: ["GET"],
        matcher: "/admin/gift-cards",
        middlewares: [
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetGiftCardsParams, query_config_1.listGiftCardsTransformQueryConfig),
        ],
    },
    {
        method: ["GET"],
        matcher: "/admin/gift-cards/:id",
        middlewares: [
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetGiftCardsParams, query_config_1.retrieveGiftCardTransformQueryConfig),
        ],
    },
    {
        method: ["GET"],
        matcher: "/admin/gift-cards/:id/orders",
        middlewares: [
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetGiftCardsParams, query_config_1.retrieveGiftCardOrdersTransformQueryConfig),
        ],
    },
    {
        method: ["POST"],
        matcher: "/admin/gift-cards",
        middlewares: [
            (0, framework_1.validateAndTransformBody)(validators_1.AdminCreateGiftCard),
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetGiftCardsParams, query_config_1.retrieveGiftCardTransformQueryConfig),
        ],
    },
    {
        method: ["POST"],
        matcher: "/admin/gift-cards/:id",
        middlewares: [
            (0, framework_1.validateAndTransformBody)(validators_1.AdminUpdateGiftCard),
            (0, framework_1.validateAndTransformQuery)(validators_1.AdminGetGiftCardsParams, query_config_1.retrieveGiftCardTransformQueryConfig),
        ],
    },
];
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWlkZGxld2FyZXMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2FkbWluL2dpZnQtY2FyZHMvbWlkZGxld2FyZXMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEseURBR21DO0FBRW5DLGlEQUl3QjtBQUN4Qiw2Q0FJc0I7QUFFVCxRQUFBLHdCQUF3QixHQUFzQjtJQUN6RDtRQUNFLE1BQU0sRUFBRSxDQUFDLEtBQUssQ0FBQztRQUNmLE9BQU8sRUFBRSxtQkFBbUI7UUFDNUIsV0FBVyxFQUFFO1lBQ1gsSUFBQSxxQ0FBeUIsRUFDdkIsb0NBQXVCLEVBQ3ZCLGdEQUFpQyxDQUNsQztTQUNGO0tBQ0Y7SUFDRDtRQUNFLE1BQU0sRUFBRSxDQUFDLEtBQUssQ0FBQztRQUNmLE9BQU8sRUFBRSx1QkFBdUI7UUFDaEMsV0FBVyxFQUFFO1lBQ1gsSUFBQSxxQ0FBeUIsRUFDdkIsb0NBQXVCLEVBQ3ZCLG1EQUFvQyxDQUNyQztTQUNGO0tBQ0Y7SUFDRDtRQUNFLE1BQU0sRUFBRSxDQUFDLEtBQUssQ0FBQztRQUNmLE9BQU8sRUFBRSw4QkFBOEI7UUFDdkMsV0FBVyxFQUFFO1lBQ1gsSUFBQSxxQ0FBeUIsRUFDdkIsb0NBQXVCLEVBQ3ZCLHlEQUEwQyxDQUMzQztTQUNGO0tBQ0Y7SUFDRDtRQUNFLE1BQU0sRUFBRSxDQUFDLE1BQU0sQ0FBQztRQUNoQixPQUFPLEVBQUUsbUJBQW1CO1FBQzVCLFdBQVcsRUFBRTtZQUNYLElBQUEsb0NBQXdCLEVBQUMsZ0NBQW1CLENBQUM7WUFDN0MsSUFBQSxxQ0FBeUIsRUFDdkIsb0NBQXVCLEVBQ3ZCLG1EQUFvQyxDQUNyQztTQUNGO0tBQ0Y7SUFDRDtRQUNFLE1BQU0sRUFBRSxDQUFDLE1BQU0sQ0FBQztRQUNoQixPQUFPLEVBQUUsdUJBQXVCO1FBQ2hDLFdBQVcsRUFBRTtZQUNYLElBQUEsb0NBQXdCLEVBQUMsZ0NBQW1CLENBQUM7WUFDN0MsSUFBQSxxQ0FBeUIsRUFDdkIsb0NBQXVCLEVBQ3ZCLG1EQUFvQyxDQUNyQztTQUNGO0tBQ0Y7Q0FDRixDQUFDIn0=