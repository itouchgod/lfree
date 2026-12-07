---
title: "MacClean Overview"
description: "Install MacClean and use its conservative cleanup, app removal, startup item, and extension inspection tools."
date: "2026-12-07"
category: "MacClean"
---

# MacClean

MacClean is a lightweight native macOS utility for fully uninstalling apps, finding leftovers, clearing caches and old installers, and reviewing startup items, extensions, and default file associations.

[Download MacClean](/downloads/MacClean-universal.dmg) — universal DMG (3.00 MB) for Apple Silicon and Intel Macs running macOS 12 Monterey or later.

## Install

1. Open `MacClean-universal.dmg`.
2. Drag **MacClean.app** to **Applications**.
3. Open MacClean from Applications.

The current build uses temporary signing and is not Apple-notarized. If macOS blocks the first launch, open **System Settings → Privacy & Security** and choose **Open Anyway**.

## What MacClean can inspect and clean

- Apps and associated caches, preferences, containers, saved state, and launch agents
- Leftovers from apps that have already been removed
- User caches and logs
- Old DMG, PKG, and XIP installers, plus macOS installer applications
- User launch agents, system launch agents, and launch daemons
- Browser extensions, screen savers, preference panes, and system extensions
- Default applications assigned to selected file types

## Safety model

- Every removal shows a complete list and requires confirmation.
- Files are moved to Trash rather than permanently deleted.
- Protected system directories such as `/System`, `/usr`, and `/bin` are never modified.
- Uncertain leftovers are not selected by default.
- Protected or administrator-only items are displayed but not silently changed.
- Disabled user launch agents are stored in a recoverable folder under the user Library.

Always review the selected paths before confirming a cleanup. Items remain recoverable until Trash is emptied.
