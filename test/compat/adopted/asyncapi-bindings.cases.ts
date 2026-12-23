// Adopted cases, asyncapi-bindings: 3 asd-authored cases covering 5 original tests of other diff tools
// (libasyncapi 5); see test/helpers/adopted.ts.
/* oxlint-disable unicorn/no-thenable -- documents with the JSON Schema keyword `then` */

import type { AdoptedCase } from "../../helpers/adopted"

export const cases: AdoptedCase[] = [
  {
    id: "AD-ASYNCAPI-BINDINGS-001",
    title: "`cedar` of bindings.sqs.queue.amber.birch[0] in channel `c` from `Delta` to `Ember`",
    covers: [
      "cmx:libasyncapi:what-changed/model/wired_comparators_test.go::TestCompareSQSPolicy_CustomStatementRuleHonored#1",
      "cmx:libasyncapi:what-changed/model/wired_comparators_test.go::TestCompareSQSPolicy_CustomStatementRuleHonored#2",
      "cmx:libasyncapi:what-changed/model/wired_comparators_test.go::TestCompareSQSPolicy_StatementEditIsGranular",
    ],
    notes: ["RC-harness-custom-rule-config", "RC-harness-async-wrapper-no-operation"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { bindings: { sqs: { queue: { amber: { birch: [{ cedar: "Delta" }] } } } } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { bindings: { sqs: { queue: { amber: { birch: [{ cedar: "Ember" }] } } } } } },
      },
    ],
    expect: [["channels/c/bindings/sqs/queue/amber/birch/0/cedar", "replace", "U", 1]],
  },
  {
    id: "AD-ASYNCAPI-BINDINGS-002",
    title: "item [1] to bindings.sqs.queue.amber.birch in channel `c`",
    covers: [
      "cmx:libasyncapi:what-changed/model/wired_comparators_test.go::TestCompareSQSPolicy_StatementAddedAndRemoved#1",
    ],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { bindings: { sqs: { queue: { amber: { birch: [{}] } } } } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { bindings: { sqs: { queue: { amber: { birch: [{}, { cedar: "Delta", ember: "*" }] } } } } } },
      },
    ],
    expect: [["channels/c/bindings/sqs/queue/amber/birch/1", "add", "U", 1]],
  },
  {
    id: "AD-ASYNCAPI-BINDINGS-003",
    title: "item [1] from bindings.sqs.queue.amber.birch in channel `c`",
    covers: [
      "cmx:libasyncapi:what-changed/model/wired_comparators_test.go::TestCompareSQSPolicy_StatementAddedAndRemoved#2",
    ],
    notes: ["RC-harness-async-wrapper-no-operation"],
    docs: [
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { bindings: { sqs: { queue: { amber: { birch: [{}, { cedar: "Delta", ember: "*" }] } } } } } },
      },
      {
        asyncapi: "3.0.0",
        info: { title: "Text 1", version: "1.0.0" },
        channels: { c: { bindings: { sqs: { queue: { amber: { birch: [{}] } } } } } },
      },
    ],
    expect: [["channels/c/bindings/sqs/queue/amber/birch/1", "remove", "U", 1]],
  },
]
