// Each test module throws on a failing assertion; no external dependencies.
for (const file of ["test.mjs","weighted-test.mjs","layer-test.mjs","characters-test.mjs","spin-networks-test.mjs","two-plaquettes-test.mjs","theta-spectrum-test.mjs","boundary-test.mjs","overlap-test.mjs","clusters-test.mjs","marked-clusters-test.mjs","spin-foam-test.mjs","blocking-test.mjs","multiscale-test.mjs","rg-stability-test.mjs","rg-contraction-test.mjs","uv-bridge-test.mjs","weak-fields-test.mjs","large-fields-test.mjs","fluctuations-test.mjs","gauge-chart-test.mjs","fluctuation-integration-test.mjs","physical-spectrum-test.mjs","transfer-trace-test.mjs","localized-spectrum-test.mjs","collective-variance-test.mjs","physical-mixing-test.mjs","temporal-renormalization-test.mjs","local-physical-mixing-test.mjs","weak-transport-test.mjs","collective-sectors-test.mjs","collective-return-test.mjs","uv-ir-audit-test.mjs","relative-spectrum-test.mjs","collective-projection-test.mjs","induced-interactions-test.mjs","multiscale-elimination-test.mjs"]) {
  console.log("=== "+file+" ===");
  await import("./"+file);
}
console.log("All thirty-seven Yang-Mills stage suites completed successfully.");
