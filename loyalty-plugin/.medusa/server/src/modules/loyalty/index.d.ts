import { PluginModule } from "../../types";
import LoyaltyModuleService from "./service";
declare const _default: import("@zjedene-medusa/types").ModuleExports<typeof LoyaltyModuleService> & {
    linkable: {
        readonly giftCard: {
            id: {
                serviceName: PluginModule.LOYALTY;
                field: "giftCard";
                linkable: "gift_card_id";
                primaryKey: "id";
            };
            toJSON: () => {
                serviceName: PluginModule.LOYALTY;
                field: "giftCard";
                linkable: "gift_card_id";
                primaryKey: "id";
            };
        };
    };
};
export default _default;
