# About this help

This documentation ships with the product. It matches the installed version and works without internet access. The help home and the end of every document show the product version the documentation belongs to.

## What is here {#contents}

The documentation is divided into three sets:

| Set         | Content                                                        | Who can see it            | Where to start                                     |
| ----------- | -------------------------------------------------------------- | ------------------------- | -------------------------------------------------- |
| User guide  | Getting started, tutorials, and a set of pages for each module | Every signed-in user      | [Product overview](overview.md)                    |
| Operations  | Configuration reference, upgrade, backup and restore           | Super administrators only | [Configuration reference](../ops/configuration.md) |
| Development | How to build, publish and manage plugins                       | Every signed-in user      | [Plugin model](../dev/plugin-overview.md)          |

A suggested reading order for the user guide:

- First time here: [Product overview](overview.md) explains what each module does, where it is and how modules work together.
- Fresh installation: [Initial setup](setup.md) covers what to do first.
- To follow along step by step: the four tutorials, starting with [Your first alert](tutorial-first-alert.md).
- When something goes wrong: check the [FAQ](faq.md) first, then the FAQ section at the end of the module's own documentation.

## How to open it {#entry}

- The question mark icon on the right of the top bar: on any page it opens the matching document in a new tab. When the page has no document yet, or you have no permission to read it, the help home opens instead. Inside the help pages it returns to the help home.
- "Help" in the avatar menu: opens the help home in a new tab.
- "Help" under "Shortcuts" on [Home](/home).

## Using the pages {#reading}

The help home has a search entry and one card per document set. Click a link in a card, or "Start reading", to open a document.

With a document open:

| Where  | What                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------ |
| Top    | Tabs for the document sets and the search entry; click a tab to switch sets                                        |
| Left   | The contents of the current set, listing every document by group                                                   |
| Centre | The text, ending with "Previous" and "Next"                                                                        |
| Right  | "On this page": click a heading to jump to that section; it follows your scrolling and is hidden on narrow windows |

A link to a product page opens that page. A link to another document opens it at the referenced section.

## Search {#search}

Click the search box, or press Ctrl K (⌘ K on a Mac) anywhere in the help pages.

- It searches every document you can see in the current language. The text is matched as typed, ignoring case, with no word splitting. If nothing is found, try a shorter term.
- Results are listed by section, at most one per section and at most 20 in total. With too many results, make the keyword more specific.
- Use the up and down arrow keys to select, Enter to open and Esc to close. The document opens at the section that matched.

## Language {#language}

Documents follow the interface language, which is switched with the globe icon on the right of the top bar. When a document has no version in the current language, the Simplified Chinese version is shown with a notice at the top.

## Where the installation guide is {#install}

Installation is not covered here, because you need it before the product is running. It is in the deployment package at `docs/install.md`. This documentation only covers what you need after installation.
