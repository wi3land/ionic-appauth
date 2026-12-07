require("ts-node").register({
    project: "test/runners/mocha/tsconfig.json"
});

// Capacitor's CommonJS builds export plugins as read-only getters, which ts-mock-imports can't replace.
// Give every importer the same mutable copy of these modules so tests can mock their exports.
const Module = require("module");
const mockable = ["@capacitor/browser", "@capacitor/core", "@capacitor/preferences", "capacitor-secure-storage-plugin"];
const copies = new Map();
const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
    const loaded = originalLoad.apply(this, arguments);
    if (!mockable.includes(request)) {
        return loaded;
    }
    if (!copies.has(request)) {
        copies.set(request, { __esModule: true, ...loaded });
    }
    return copies.get(request);
};
