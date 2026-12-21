# Navigation checks

## Route behavior

Use the router’s tree renderer for all tree-dependent behavior, including redirects, guards, parameters and missing destinations, because a single screen bypasses layouts and navigators. Prefer asserting which subtree mounts and passing screen inputs directly for isolated logic tests.

## Platform behavior

Cover native navigation end to end on a real build after verifying it starts. Mocks cannot establish native tab behavior. Prefer isolating platform calls so app logic stays testable.
