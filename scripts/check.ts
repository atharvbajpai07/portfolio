import assert from "node:assert/strict";
import { mappedSkills, roles, roleUses, uses } from "../src/data.ts";

assert(!uses("JavaScript APIs", "Java") && uses("Java APIs", "Java"));
assert(!uses("built in React Native", "React") && uses("in React 19,", "React"));
assert(!uses("a GitHub prototype", "Git"));
assert(mappedSkills.includes("TypeScript") && mappedSkills.length > 20);
assert(roles.every((r) => mappedSkills.some((s) => roleUses(r, s))));
console.log("ok", mappedSkills.length, "skills mapped");
