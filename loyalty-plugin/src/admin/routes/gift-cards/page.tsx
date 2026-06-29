import { defineRouteConfig } from "@medusajs/admin-sdk";
import { Toaster } from "@medusajs/ui";
import { Gift } from "@medusajs/icons";
import { TwoColumnLayout } from "../../components/layouts/two-column";
import GiftCardProductsSection from "./components/gift-card-products-section";
import { GiftCardsTable } from "./components/gift-cards-table/gift-cards-table";

const GiftCardsPage = () => {
  return (
    <>
      <TwoColumnLayout
        firstCol={<GiftCardsTable />}
        secondCol={<GiftCardProductsSection />}
      />

      <Toaster />
    </>
  );
};

export const config = defineRouteConfig({
  label: "Gift Cards",
  icon: Gift,
});

export default GiftCardsPage;
