# Screen images

## First frame

Gate the first screen on runtime fonts to prevent reflow. Prefer continuing on failure and report only if permitted.

## Required assets

Preload first-use assets because bundling alone may leave them unavailable. Prefer deferring large nonessential assets until needed to avoid slowing launch.

## Image rendering

Key recycled views by image source or old rows may flash during scrolling. Give images dimensions or an aspect ratio to prevent shifts. Prefer per-use freshness for durable images versus one-time URLs and a placeholder while waiting to avoid blank space.
