"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const types_1 = require("../../../types");
exports.default = utils_1.model.define({ tableName: "loyalty_gift_card", name: "GiftCard" }, {
    id: utils_1.model.id({ prefix: "gcard" }).primaryKey(),
    status: utils_1.model.enum(types_1.GiftCardStatus).default(types_1.GiftCardStatus.PENDING),
    value: utils_1.model.bigNumber(),
    code: utils_1.model.text().searchable().unique(),
    currency_code: utils_1.model.text().searchable(),
    expires_at: utils_1.model.dateTime().nullable(),
    reference_id: utils_1.model.text().nullable(),
    reference: utils_1.model.text().nullable(),
    line_item_id: utils_1.model.text().nullable(),
    note: utils_1.model.text().nullable(),
    metadata: utils_1.model.json().nullable(),
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2lmdC1jYXJkLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvbG95YWx0eS9tb2RlbHMvZ2lmdC1jYXJkLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBQUEsMkRBQXdEO0FBQ3hELDBDQUFnRDtBQUVoRCxrQkFBZSxhQUFLLENBQUMsTUFBTSxDQUN6QixFQUFFLFNBQVMsRUFBRSxtQkFBbUIsRUFBRSxJQUFJLEVBQUUsVUFBVSxFQUFFLEVBQ3BEO0lBQ0UsRUFBRSxFQUFFLGFBQUssQ0FBQyxFQUFFLENBQUMsRUFBRSxNQUFNLEVBQUUsT0FBTyxFQUFFLENBQUMsQ0FBQyxVQUFVLEVBQUU7SUFDOUMsTUFBTSxFQUFFLGFBQUssQ0FBQyxJQUFJLENBQUMsc0JBQWMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxzQkFBYyxDQUFDLE9BQU8sQ0FBQztJQUNsRSxLQUFLLEVBQUUsYUFBSyxDQUFDLFNBQVMsRUFBRTtJQUN4QixJQUFJLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFVBQVUsRUFBRSxDQUFDLE1BQU0sRUFBRTtJQUN4QyxhQUFhLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFVBQVUsRUFBRTtJQUN4QyxVQUFVLEVBQUUsYUFBSyxDQUFDLFFBQVEsRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUN2QyxZQUFZLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUNyQyxTQUFTLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUNsQyxZQUFZLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUNyQyxJQUFJLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUM3QixRQUFRLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtDQUNsQyxDQUNGLENBQUMifQ==