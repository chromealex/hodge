// Each test module throws on a failing assertion; no external dependencies.
for (const file of ["test.mjs","weighted-test.mjs","layer-test.mjs","characters-test.mjs","spin-networks-test.mjs"]) {
  console.log("=== "+file+" ===");
  await import("./"+file);
}
console.log("All five Yang-Mills stage suites completed successfully.");
