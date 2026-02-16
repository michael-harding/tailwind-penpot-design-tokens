const fs = require("fs");

const filePath = "/home/michael/Development/design_tokens/colors.json";
const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

for (const [key, value] of Object.entries(data)) {
  // Skip root-level metadata keys
  if (key.startsWith("$")) continue;

  // Skip if not an object (shouldn't happen, but be safe)
  if (typeof value !== "object" || value === null) continue;

  // If this group has $type but no $value (i.e. it's a group, not a standalone token)
  if (value.$type && !value.$value) {
    const groupType = value.$type;
    delete value.$type;

    // Push $type down to each child that has $value
    for (const [childKey, childValue] of Object.entries(value)) {
      if (childKey.startsWith("$")) continue;
      if (typeof childValue === "object" && childValue !== null && childValue.$value) {
        childValue.$type = groupType;
      }
    }
  }
  // Tokens that already have both $type and $value (like black, white) are left as-is
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf-8");
console.log("Done. Flattened $type into individual tokens.");
