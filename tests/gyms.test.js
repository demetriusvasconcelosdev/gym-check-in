import test from "node:test";
import assert from "node:assert/strict";
import { Gyms } from "../src/domain/gyms.js";
test("domain invariants", () => {
  const gyms = new Gyms(),
    gym = gyms.register("Center", 0, 0);
  assert.throws(() => gyms.checkIn("alex", gym.id, 10, 10));
  const visit = gyms.checkIn("alex", gym.id, 0, 0);
  assert.throws(() => gyms.checkIn("alex", gym.id, 0, 0));
  assert.ok(gyms.validate(visit.id).verified);
  assert.throws(() => gyms.validate(visit.id));
});
