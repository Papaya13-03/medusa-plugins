"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.storeCartMiddlewares = void 0;
const framework_1 = require("@zjedene-medusa/framework");
const validators_1 = require("@zjedene-medusa/medusa/api/store/carts/validators");
const query_config_1 = require("./query-config");
const validators_2 = require("./validators");
exports.storeCartMiddlewares = [
    {
        method: ["POST"],
        matcher: "/store/carts/:id/gift-cards",
        middlewares: [
            (0, framework_1.validateAndTransformBody)(validators_2.StoreAddGiftCardToCart),
            (0, framework_1.validateAndTransformQuery)(validators_1.StoreGetCartsCart, query_config_1.retrieveTransformQueryConfig),
        ],
    },
    {
        method: ["DELETE"],
        matcher: "/store/carts/:id/gift-cards",
        middlewares: [
            (0, framework_1.validateAndTransformBody)(validators_2.StoreRemoveGiftCardFromCart),
            (0, framework_1.validateAndTransformQuery)(validators_1.StoreGetCartsCart, query_config_1.retrieveTransformQueryConfig),
        ],
    },
    {
        method: ["POST"],
        matcher: "/store/carts/:id/store-credits",
        middlewares: [
            (0, framework_1.authenticate)("customer", ["session", "bearer"]),
            (0, framework_1.validateAndTransformBody)(validators_2.StoreAddStoreCreditsToCart),
            (0, framework_1.validateAndTransformQuery)(validators_1.StoreGetCartsCart, query_config_1.retrieveTransformQueryConfig),
        ],
    },
];
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWlkZGxld2FyZXMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL2NhcnRzL21pZGRsZXdhcmVzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLHlEQUltQztBQUVuQyxrRkFBc0Y7QUFDdEYsaURBQThEO0FBQzlELDZDQUlzQjtBQUVULFFBQUEsb0JBQW9CLEdBQXNCO0lBQ3JEO1FBQ0UsTUFBTSxFQUFFLENBQUMsTUFBTSxDQUFDO1FBQ2hCLE9BQU8sRUFBRSw2QkFBNkI7UUFDdEMsV0FBVyxFQUFFO1lBQ1gsSUFBQSxvQ0FBd0IsRUFBQyxtQ0FBc0IsQ0FBQztZQUNoRCxJQUFBLHFDQUF5QixFQUN2Qiw4QkFBaUIsRUFDakIsMkNBQTRCLENBQzdCO1NBQ0Y7S0FDRjtJQUNEO1FBQ0UsTUFBTSxFQUFFLENBQUMsUUFBUSxDQUFDO1FBQ2xCLE9BQU8sRUFBRSw2QkFBNkI7UUFDdEMsV0FBVyxFQUFFO1lBQ1gsSUFBQSxvQ0FBd0IsRUFBQyx3Q0FBMkIsQ0FBQztZQUNyRCxJQUFBLHFDQUF5QixFQUN2Qiw4QkFBaUIsRUFDakIsMkNBQTRCLENBQzdCO1NBQ0Y7S0FDRjtJQUNEO1FBQ0UsTUFBTSxFQUFFLENBQUMsTUFBTSxDQUFDO1FBQ2hCLE9BQU8sRUFBRSxnQ0FBZ0M7UUFDekMsV0FBVyxFQUFFO1lBQ1gsSUFBQSx3QkFBWSxFQUFDLFVBQVUsRUFBRSxDQUFDLFNBQVMsRUFBRSxRQUFRLENBQUMsQ0FBQztZQUMvQyxJQUFBLG9DQUF3QixFQUFDLHVDQUEwQixDQUFDO1lBQ3BELElBQUEscUNBQXlCLEVBQ3ZCLDhCQUFpQixFQUNqQiwyQ0FBNEIsQ0FDN0I7U0FDRjtLQUNGO0NBQ0YsQ0FBQyJ9