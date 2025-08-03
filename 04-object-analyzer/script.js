// Starter data
const settings = {
  darkMode: true,
  notifications: false,
  autoSave: true,
  spellCheck: false,
  grammarCheck: true
};

// Start coding here...

const entries = Object.entries(settings);
const enabled = entries.filter(([_, value]) => value);
const enabledSettings = Object.fromEntries(enabled);
const trueCount = enabled.length;

console.log("✅ Enabled Settings:");
enabled.forEach(([key]) => console.log(`${key}: true`));

console.log(` Total true settings: ${trueCount}`);
console.log(" Filtered Entries:", enabled);
console.log(" Rebuilt Object with true settings:", enabledSettings);
