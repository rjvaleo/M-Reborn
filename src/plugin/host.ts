// Where this build is running, with no imports, so the store can ask without
// pulling in the bridge (which itself imports the store).

type JuceGlobal = { backend?: unknown };

/** True inside the plugin or the standalone app; false in a plain browser. */
export function isHosted(): boolean {
  const juce = (globalThis as { __JUCE__?: JuceGlobal }).__JUCE__;
  return Boolean(juce?.backend);
}
