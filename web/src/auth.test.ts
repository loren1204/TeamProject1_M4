import { test } from "node:test";
import assert from "node:assert/strict";
import {
  accountRole,
  demoRoleFromSearch,
  accountStorageKey,
  validateNewPassword,
} from "./auth-config";
test("accounts default to student; only admin-owned app metadata grants instructor access", () => {
  assert.equal(accountRole(undefined), "student");
  assert.equal(accountRole({ role: "student" }), "student");
  assert.equal(accountRole({ role: "instructor" }), "instructor");
  assert.equal(accountRole({ role: "admin" }), "student");
});
test("demo entry links require the explicit demo flag and do not grant account roles", () => {
  assert.equal(demoRoleFromSearch("?demo=instructor", false), null);
  assert.equal(demoRoleFromSearch("?demo=student", false), null);
  assert.equal(demoRoleFromSearch("?demo=instructor", true), "instructor");
  assert.equal(demoRoleFromSearch("?demo=student", true), "student");
  assert.equal(demoRoleFromSearch("?role=instructor", true), null);
  assert.equal(demoRoleFromSearch("?demo=admin", true), null);
  assert.equal(accountRole({ user_metadata: { role: "instructor" } }), "student");
});
test("account workspace keys are isolated from each other and guest demonstration state", () => {
  assert.notEqual(
    accountStorageKey("student-a"),
    accountStorageKey("student-b"),
  );
  assert.notEqual(accountStorageKey("student-a"), accountStorageKey(null));
});
test("new passwords enforce length and matching confirmation", () => {
  assert(validateNewPassword("short"));
  assert(validateNewPassword("a".repeat(129)));
  assert(validateNewPassword("Sufficient123", "Different123"));
  assert.equal(validateNewPassword("Sufficient123", "Sufficient123"), "");
});

