import { expect, test } from "vitest";
import { schema } from "../pages/promotions/promotionSchema";

test.each([
  [2, 100, false],
  [2, 99, true],
  [4, 100, true],
  [1, 100, true],
])("promotion action %i with value %i", (action, amount, valid) => {
  for (const rule_id of [
    { promotion_rule_action_id: action },
    { promotion_rule_action: { id: String(action) } },
  ]) {
    const promotion = { rule_id, amount };
    if (valid) {
      expect(schema.validateSyncAt("amount", promotion)).toBe(amount);
    } else {
      expect(() => schema.validateSyncAt("amount", promotion)).toThrow(/redemption cap/);
    }
  }
});
