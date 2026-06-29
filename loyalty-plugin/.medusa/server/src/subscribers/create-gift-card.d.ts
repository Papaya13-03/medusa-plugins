import type { SubscriberArgs, SubscriberConfig } from "@zjedene-medusa/framework";
export default function createGiftCardHandler({ event: { data }, container, }: SubscriberArgs<{
    id: string;
}>): Promise<void>;
export declare const config: SubscriberConfig;
