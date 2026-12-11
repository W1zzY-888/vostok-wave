// A provider contract only. There are deliberately no payment routes or fake checkout flows.
export type Currency = "RUB" | "CNY" | "USD";
export interface OfficialPaymentProvider {
  name: "alipay" | "wechat-pay";
  createPayment(input: {
    orderId: string;
    amountMinor: number;
    currency: Currency;
    returnUrl: string;
  }): Promise<{ providerId: string; redirectUrl: string }>;
  verifyWebhook(
    rawBody: Uint8Array,
    signature: string,
  ): Promise<{
    orderId: string;
    paid: boolean;
    amountMinor: number;
    currency: Currency;
  }>;
}
export function getPaymentProvider(): never {
  throw new Error(
    "Payments are disabled. An approved legal entity and official acquiring partner are required.",
  );
}
