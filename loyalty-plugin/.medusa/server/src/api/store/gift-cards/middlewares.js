"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.storeGiftCardsMiddlewares = void 0;
const framework_1 = require("@zjedene-medusa/framework");
const query_config_1 = require("./query-config");
const validators_1 = require("./validators");
exports.storeGiftCardsMiddlewares = [
    {
        method: ["GET"],
        matcher: "/store/gift-cards/:code",
        middlewares: [
            (0, framework_1.validateAndTransformQuery)(validators_1.StoreGetGiftCardParams, query_config_1.retrieveGiftCardTransformQueryConfig),
        ],
    },
];
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWlkZGxld2FyZXMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL3N0b3JlL2dpZnQtY2FyZHMvbWlkZGxld2FyZXMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEseURBSW1DO0FBRW5DLGlEQUFzRTtBQUN0RSw2Q0FBMkU7QUFFOUQsUUFBQSx5QkFBeUIsR0FBc0I7SUFDMUQ7UUFDRSxNQUFNLEVBQUUsQ0FBQyxLQUFLLENBQUM7UUFDZixPQUFPLEVBQUUseUJBQXlCO1FBQ2xDLFdBQVcsRUFBRTtZQUNYLElBQUEscUNBQXlCLEVBQ3ZCLG1DQUFzQixFQUN0QixtREFBb0MsQ0FDckM7U0FDRjtLQUNGO0NBQ0YsQ0FBQyJ9