export const manifests: Array<UmbExtensionManifest> = [
  {
    name: "Spotler Extension Entrypoint",
    alias: "SpotlerExtension.Entrypoint",
    type: "backofficeEntryPoint",
    js: () => import("./entrypoint.js"),
  },
];
