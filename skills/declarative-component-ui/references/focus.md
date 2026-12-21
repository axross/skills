# Returning to a screen

## Device events

Where browser events are absent connect both foreground and connectivity changes once at application scope near cache setup before relying on automatic refresh. Settings alone cannot deliver events. Provide cleanup for both listeners to prevent leaks and prefer avoiding duplicate browser focus tracking.

## Screen focus

Navigation can reveal a mounted screen without foregrounding the app. On explicit focus refresh target only stale, active results by key to avoid refreshing unrelated screens. Prefer skipping duplicate mount events and using natural freshness expiry when the window is known.

## Hidden screens

Prefer detaching frequent refreshes and polling while mounted but invisible to conserve power and data. Prefer checking that detachment is supported and reconnect when visible. Never substitute detachment for gating a read that cannot run.

## Offline display

Keep local reads usable offline and prefer local answers first when available. Show meaningful waiting for paused reads since no spinner can finish. Prefer deciding each screen's offline behavior explicitly, including usable content, valid emptiness or failure.

Grade unwired refresh, application listeners tied to a component, unscoped focus refresh, network-gated local reads and stuck pending spinners Major. Missing cleanup and duplicate mount reads are Minor.
