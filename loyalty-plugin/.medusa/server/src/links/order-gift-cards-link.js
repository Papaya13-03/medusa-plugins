"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const order_1 = __importDefault(require("@zjedene-medusa/medusa/order"));
const loyalty_1 = __importDefault(require("../modules/loyalty"));
exports.default = (0, utils_1.defineLink)({ linkable: order_1.default.linkable.order, isList: true }, {
    linkable: loyalty_1.default.linkable.giftCard,
    isList: true,
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib3JkZXItZ2lmdC1jYXJkcy1saW5rLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2xpbmtzL29yZGVyLWdpZnQtY2FyZHMtbGluay50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7OztBQUFBLDJEQUE2RDtBQUM3RCx5RUFBdUQ7QUFDdkQsaUVBQStDO0FBRS9DLGtCQUFlLElBQUEsa0JBQVUsRUFDdkIsRUFBRSxRQUFRLEVBQUUsZUFBVyxDQUFDLFFBQVEsQ0FBQyxLQUFLLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUN0RDtJQUNFLFFBQVEsRUFBRSxpQkFBYSxDQUFDLFFBQVEsQ0FBQyxRQUFRO0lBQ3pDLE1BQU0sRUFBRSxJQUFJO0NBQ2IsQ0FDRixDQUFDIn0=