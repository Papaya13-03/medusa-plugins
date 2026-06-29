"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const loyalty_1 = __importDefault(require("../modules/loyalty"));
const store_credit_1 = __importDefault(require("../modules/store-credit"));
exports.default = (0, utils_1.defineLink)({ linkable: loyalty_1.default.linkable.giftCard, isList: true }, store_credit_1.default.linkable.storeCreditAccount);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2lmdC1jYXJkLXN0b3JlLWNyZWRpdC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9saW5rcy9naWZ0LWNhcmQtc3RvcmUtY3JlZGl0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7O0FBQUEsMkRBQTZEO0FBQzdELGlFQUErQztBQUMvQywyRUFBd0Q7QUFFeEQsa0JBQWUsSUFBQSxrQkFBVSxFQUN2QixFQUFFLFFBQVEsRUFBRSxpQkFBYSxDQUFDLFFBQVEsQ0FBQyxRQUFRLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUMzRCxzQkFBaUIsQ0FBQyxRQUFRLENBQUMsa0JBQWtCLENBQzlDLENBQUMifQ==