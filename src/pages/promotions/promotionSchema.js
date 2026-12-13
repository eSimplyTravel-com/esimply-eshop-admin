import * as yup from "yup";

export const schema = yup.object().shape({
  name: yup
    .string()
    .label("Name")
    .max(30)
    .min(2)
    .required()
    .nullable()
    .test(
      "not-only-spaces",
      "Name cannot be only spaces",
      (value) => value == null || value.trim().length > 0
    ),
  code: yup
    .string()
    .label("Code")
    .min(2)
    .max(30)
    .required()
    .nullable()
    .test(
      "not-only-spaces",
      "Code cannot be only spaces",
      (value) => value == null || value.trim().length > 0
    ),
  rule_id: yup.object().label("Rule").required().nullable(),
  amount: yup
    .number()
    .label("Value")
    .required()
    .nullable()
    .min(1, "Value must be at least 1")
    .test(
      "free-plan-policy",
      "Create 100% discounts with the partner code procedure so verification and a redemption cap are applied.",
      function (value) {
        const rule = this.parent.rule_id;
        const action = rule?.promotion_rule_action_id ?? rule?.promotion_rule_action?.id;
        return Number(action) !== 2 || value < 100;
      }
    )
    .when("rule_id", {
      is: (value) =>
        value?.promotion_rule_action?.name
          ?.toLowerCase()
          ?.includes("percentage"),
      then: (schema) => schema.max(100, "Value must be at most 100"),
      otherwise: (schema) => schema,
    }),
  duration: yup
    .array()
    .nullable()
    .label("Duration")
    .required("Duration is required")
    .length(2, "Duration must have exactly 2 elements")
    .test("at-least-one", "From or To is required", (value) => {
      if (!Array.isArray(value)) return false;
      const [from, to] = value;
      return from == null || to == null ? false : true;
    }),
  bundle_code: yup.array().label("Bundles").nullable().max(5),
  /* EXPLANATION : The limit of 5 items is based on each UUID being 36 characters long plus 4 commas separating them,
 fitting within the database varchar field limit of 200 characters.*/
});
