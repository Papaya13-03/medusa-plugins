"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const framework_1 = require("@zjedene-medusa/framework");
const middlewares_1 = require("./admin/gift-cards/middlewares");
const middlewares_2 = require("./admin/store-credit-accounts/middlewares");
const middlewares_3 = require("./store/carts/middlewares");
const middlewares_4 = require("./store/gift-cards/middlewares");
const middlewares_5 = require("./store/store-credit-accounts/middlewares");
exports.default = (0, framework_1.defineMiddlewares)({
    routes: [
        ...middlewares_1.adminGiftCardMiddlewares,
        ...middlewares_4.storeGiftCardsMiddlewares,
        ...middlewares_2.adminStoreCreditAccountMiddlewares,
        ...middlewares_5.storeStoreCreditAccountMiddlewares,
        ...middlewares_3.storeCartMiddlewares,
    ],
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWlkZGxld2FyZXMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvYXBpL21pZGRsZXdhcmVzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBQUEseURBQThEO0FBQzlELGdFQUEwRTtBQUMxRSwyRUFBK0Y7QUFDL0YsMkRBQWlFO0FBQ2pFLGdFQUEyRTtBQUMzRSwyRUFBK0Y7QUFFL0Ysa0JBQWUsSUFBQSw2QkFBaUIsRUFBQztJQUMvQixNQUFNLEVBQUU7UUFDTixHQUFHLHNDQUF3QjtRQUMzQixHQUFHLHVDQUF5QjtRQUM1QixHQUFHLGdEQUFrQztRQUNyQyxHQUFHLGdEQUFrQztRQUNyQyxHQUFHLGtDQUFvQjtLQUN4QjtDQUNGLENBQUMsQ0FBQyJ9