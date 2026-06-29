"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const loyalty_1 = __importDefault(require("../modules/loyalty"));
(0, utils_1.defineLink)({
    linkable: loyalty_1.default.linkable.giftCard,
    field: "line_item_id",
}, {
    serviceName: "order",
    entity: "OrderLineItem",
    alias: "line_item",
    field: "id",
    linkable: "OrderLineItem",
    primaryKey: "id",
}, { readOnly: true, isList: false });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib3JkZXItbGluZS1pdGVtLWdpZnQtY2FyZC1saW5rLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2xpbmtzL29yZGVyLWxpbmUtaXRlbS1naWZ0LWNhcmQtbGluay50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7OztBQUFBLDJEQUE2RDtBQUM3RCxpRUFBK0M7QUFFL0MsSUFBQSxrQkFBVSxFQUNSO0lBQ0UsUUFBUSxFQUFFLGlCQUFhLENBQUMsUUFBUSxDQUFDLFFBQVE7SUFDekMsS0FBSyxFQUFFLGNBQWM7Q0FDdEIsRUFDRDtJQUNFLFdBQVcsRUFBRSxPQUFPO0lBQ3BCLE1BQU0sRUFBRSxlQUFlO0lBQ3ZCLEtBQUssRUFBRSxXQUFXO0lBQ2xCLEtBQUssRUFBRSxJQUFJO0lBQ1gsUUFBUSxFQUFFLGVBQWU7SUFDekIsVUFBVSxFQUFFLElBQUk7Q0FDakIsRUFDRCxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBRSxDQUNsQyxDQUFDIn0=