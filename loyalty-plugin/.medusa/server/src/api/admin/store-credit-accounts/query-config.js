"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listStoreCreditAccountTransactionsTransformQueryConfig = exports.retrieveStoreCreditAccountTransactionsTransformQueryConfig = exports.storeCreditAccountTransactionsFields = exports.listStoreCreditAccountsTransformQueryConfig = exports.retrieveStoreCreditAccountTransformQueryConfig = exports.storeCreditAccountFields = void 0;
exports.storeCreditAccountFields = [
    "id",
    "currency_code",
    "customer_id",
    "code",
    "*customer",
    "credits",
    "debits",
    "balance",
    "updated_at",
    "created_at",
    "metadata",
];
exports.retrieveStoreCreditAccountTransformQueryConfig = {
    defaults: exports.storeCreditAccountFields,
    isList: false,
};
exports.listStoreCreditAccountsTransformQueryConfig = {
    defaults: exports.storeCreditAccountFields,
    isList: true,
};
exports.storeCreditAccountTransactionsFields = [
    "id",
    "amount",
    "type",
    "reference",
    "reference_id",
    "note",
    "updated_at",
    "created_at",
    "metadata",
];
exports.retrieveStoreCreditAccountTransactionsTransformQueryConfig = {
    defaults: exports.storeCreditAccountTransactionsFields,
    isList: false,
};
exports.listStoreCreditAccountTransactionsTransformQueryConfig = {
    defaults: exports.storeCreditAccountTransactionsFields,
    isList: true,
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicXVlcnktY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL2FwaS9hZG1pbi9zdG9yZS1jcmVkaXQtYWNjb3VudHMvcXVlcnktY29uZmlnLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFhLFFBQUEsd0JBQXdCLEdBQUc7SUFDdEMsSUFBSTtJQUNKLGVBQWU7SUFDZixhQUFhO0lBQ2IsTUFBTTtJQUNOLFdBQVc7SUFDWCxTQUFTO0lBQ1QsUUFBUTtJQUNSLFNBQVM7SUFDVCxZQUFZO0lBQ1osWUFBWTtJQUNaLFVBQVU7Q0FDWCxDQUFDO0FBRVcsUUFBQSw4Q0FBOEMsR0FBRztJQUM1RCxRQUFRLEVBQUUsZ0NBQXdCO0lBQ2xDLE1BQU0sRUFBRSxLQUFLO0NBQ2QsQ0FBQztBQUVXLFFBQUEsMkNBQTJDLEdBQUc7SUFDekQsUUFBUSxFQUFFLGdDQUF3QjtJQUNsQyxNQUFNLEVBQUUsSUFBSTtDQUNiLENBQUM7QUFFVyxRQUFBLG9DQUFvQyxHQUFHO0lBQ2xELElBQUk7SUFDSixRQUFRO0lBQ1IsTUFBTTtJQUNOLFdBQVc7SUFDWCxjQUFjO0lBQ2QsTUFBTTtJQUNOLFlBQVk7SUFDWixZQUFZO0lBQ1osVUFBVTtDQUNYLENBQUM7QUFFVyxRQUFBLDBEQUEwRCxHQUFHO0lBQ3hFLFFBQVEsRUFBRSw0Q0FBb0M7SUFDOUMsTUFBTSxFQUFFLEtBQUs7Q0FDZCxDQUFDO0FBRVcsUUFBQSxzREFBc0QsR0FBRztJQUNwRSxRQUFRLEVBQUUsNENBQW9DO0lBQzlDLE1BQU0sRUFBRSxJQUFJO0NBQ2IsQ0FBQyJ9