"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const gift_card_1 = __importDefault(require("./models/gift-card"));
class LoyaltyModuleService extends (0, utils_1.MedusaService)({
    GiftCard: gift_card_1.default,
}) {
}
exports.default = LoyaltyModuleService;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VydmljZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL2xveWFsdHkvc2VydmljZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7OztBQUFBLDJEQUFnRTtBQUNoRSxtRUFBMEM7QUFFMUMsTUFBTSxvQkFBcUIsU0FBUSxJQUFBLHFCQUFhLEVBQUM7SUFDL0MsUUFBUSxFQUFSLG1CQUFRO0NBQ1QsQ0FBQztDQUFHO0FBRUwsa0JBQWUsb0JBQW9CLENBQUMifQ==