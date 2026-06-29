"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const customer_1 = __importDefault(require("@zjedene-medusa/medusa/customer"));
const store_credit_1 = __importDefault(require("../modules/store-credit"));
(0, utils_1.defineLink)({
    linkable: store_credit_1.default.linkable.storeCreditAccount,
    field: "customer_id",
}, customer_1.default.linkable.customer, { readOnly: true, isList: false });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3VzdG9tZXItc3RvcmUtY3JlZGl0LWFjY291bnQtbGluay5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9saW5rcy9jdXN0b21lci1zdG9yZS1jcmVkaXQtYWNjb3VudC1saW5rLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7O0FBQUEsMkRBQTZEO0FBQzdELCtFQUE2RDtBQUM3RCwyRUFBd0Q7QUFFeEQsSUFBQSxrQkFBVSxFQUNSO0lBQ0UsUUFBUSxFQUFFLHNCQUFpQixDQUFDLFFBQVEsQ0FBQyxrQkFBa0I7SUFDdkQsS0FBSyxFQUFFLGFBQWE7Q0FDckIsRUFDRCxrQkFBYyxDQUFDLFFBQVEsQ0FBQyxRQUFRLEVBQ2hDLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFLENBQ2xDLENBQUMifQ==