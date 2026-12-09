---
title: "Wubi Guide"
description: "Download, install, and use the Wubi 86 input method for macOS."
date: "2026-12-09"
category: "Wubi"
---

Wubi is a native Chinese input method for macOS with about 137,000 Wubi 86 character and phrase entries. It also accepts full Pinyin, suggests local typo corrections, and works offline without an account.

## Download

[Download Wubi 1.4 for macOS (Universal DMG)](/downloads/Wubi-1.4-Universal.dmg)

- **Version:** 1.4
- **System:** macOS 12.0 Monterey or later
- **Architecture:** One universal build for Apple silicon and Intel
- **File size:** 10,810,009 bytes (about 10.8 MB)
- **SHA-256:** `bee7b03acce8e7a9106245261d8043e31d65632f1a56c3609e9084ad9302a6de`
- **Compatibility check:** Confirmed on Apple M4. Intel on Monterey 12.7.6 has not been verified on physical hardware.

## Installation

1. Open the downloaded DMG and double-click **五笔设置** (Wubi Settings) inside the disk image. The settings interface is in Simplified Chinese.
2. Click **安装输入法** (Install Input Method) and follow the macOS prompt to allow Wubi.
3. Choose **五笔** from the input menu in the menu bar, then eject the disk image.

To add Wubi manually, use **System Settings → Keyboard → Text Input → Edit** on macOS 13 or later, or **System Preferences → Keyboard → Input Sources** on macOS 12. Click **+** and search for **五笔**.

## First launch

This build is ad hoc signed and has not been notarized by Apple. If macOS blocks it because it cannot verify the developer, confirm that you trust the source and verify the SHA-256 above before using **Open Anyway** in Privacy & Security. See [Apple's instructions](https://support.apple.com/en-us/102445).

## Keyboard shortcuts

| Key | Action |
|-----|--------|
| **1–9** | Choose a candidate on the current page |
| **Space** | Choose the first candidate on the current page |
| **Return** | Insert the letters exactly as typed |
| **- / =** or **Page Up / Page Down** | Page through candidates |
| **Delete (Backspace)** | Remove the last letter |
| **Esc** | Cancel the current composition |

## Try it

Type `pingyin` to find **拼音**. To enter an English word while composing, type it and press Return. With longer Pinyin input, select the whole result or choose a leading character or phrase and continue selecting from the remaining Pinyin.

## Dictionary credits

The Wubi 86 table comes from [Rime Wubi](https://github.com/rime/rime-wubi) (LGPL-3.0). The Pinyin dictionary comes from [Rime's Simplified Chinese Pinyin dictionary](https://github.com/rime/rime-pinyin-simp) (Apache-2.0). Their license files are included in the installer.
