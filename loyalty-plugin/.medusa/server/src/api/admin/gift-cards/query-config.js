"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.retrieveGiftCardOrdersTransformQueryConfig = exports.listGiftCardsTransformQueryConfig = exports.retrieveGiftCardTransformQueryConfig = exports.giftCardOrderFields = exports.giftCardFields = void 0;
exports.giftCardFields = [
    "id",
    "status",
    "code",
    "value",
    "currency_code",
    "line_item_id",
    "reference_id",
    "reference",
    "expires_at",
    "note",
    "updated_at",
    "created_at",
    "metadata",
];
exports.giftCardOrderFields = ["id", "display_id", "version", "status"];
exports.retrieveGiftCardTransformQueryConfig = {
    defaults: exports.giftCardFields,
    isList: false,
};
exports.listGiftCardsTransformQueryConfig = {
    defaults: exports.giftCardFields,
    isList: true,
};
exports.retrieveGiftCardOrdersTransformQueryConfig = {
    defaults: exports.giftCardOrderFields,
    isList: false,
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicXVlcnktY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL2FwaS9hZG1pbi9naWZ0LWNhcmRzL3F1ZXJ5LWNvbmZpZy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBYSxRQUFBLGNBQWMsR0FBRztJQUM1QixJQUFJO0lBQ0osUUFBUTtJQUNSLE1BQU07SUFDTixPQUFPO0lBQ1AsZUFBZTtJQUNmLGNBQWM7SUFDZCxjQUFjO0lBQ2QsV0FBVztJQUNYLFlBQVk7SUFDWixNQUFNO0lBQ04sWUFBWTtJQUNaLFlBQVk7SUFDWixVQUFVO0NBQ1gsQ0FBQztBQUVXLFFBQUEsbUJBQW1CLEdBQUcsQ0FBQyxJQUFJLEVBQUUsWUFBWSxFQUFFLFNBQVMsRUFBRSxRQUFRLENBQUMsQ0FBQztBQUVoRSxRQUFBLG9DQUFvQyxHQUFHO0lBQ2xELFFBQVEsRUFBRSxzQkFBYztJQUN4QixNQUFNLEVBQUUsS0FBSztDQUNkLENBQUM7QUFFVyxRQUFBLGlDQUFpQyxHQUFHO0lBQy9DLFFBQVEsRUFBRSxzQkFBYztJQUN4QixNQUFNLEVBQUUsSUFBSTtDQUNiLENBQUM7QUFFVyxRQUFBLDBDQUEwQyxHQUFHO0lBQ3hELFFBQVEsRUFBRSwyQkFBbUI7SUFDN0IsTUFBTSxFQUFFLEtBQUs7Q0FDZCxDQUFDIn0=