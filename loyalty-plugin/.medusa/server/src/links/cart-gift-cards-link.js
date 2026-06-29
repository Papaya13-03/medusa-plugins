"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const cart_1 = __importDefault(require("@zjedene-medusa/medusa/cart"));
const loyalty_1 = __importDefault(require("../modules/loyalty"));
exports.default = (0, utils_1.defineLink)({ linkable: cart_1.default.linkable.cart, isList: true }, {
    linkable: loyalty_1.default.linkable.giftCard,
    isList: true,
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2FydC1naWZ0LWNhcmRzLWxpbmsuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbGlua3MvY2FydC1naWZ0LWNhcmRzLWxpbmsudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQSwyREFBNkQ7QUFDN0QsdUVBQXFEO0FBQ3JELGlFQUErQztBQUUvQyxrQkFBZSxJQUFBLGtCQUFVLEVBQ3ZCLEVBQUUsUUFBUSxFQUFFLGNBQVUsQ0FBQyxRQUFRLENBQUMsSUFBSSxFQUFFLE1BQU0sRUFBRSxJQUFJLEVBQUUsRUFDcEQ7SUFDRSxRQUFRLEVBQUUsaUJBQWEsQ0FBQyxRQUFRLENBQUMsUUFBUTtJQUN6QyxNQUFNLEVBQUUsSUFBSTtDQUNiLENBQ0YsQ0FBQyJ9