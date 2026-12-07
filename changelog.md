## 1.4.0-alpha-3

## Important: This is an alpha release which means in future we can change implementation, add new feature, modify existing feature or remove a feature entirely without any notification

### UI module

#### New features

##### Temporary Child & Temporary Portals

- `nodeMethods.child(tagName, timeout)`: Accepts an optional `timeout` parameter (in milliseconds) to automatically remove the child element after the given duration
- `View.getView(viewName).child(tagName, timeout)`: Also supports the optional `timeout` parameter
- `nodeMethods.connectPortal(portal, timeout)`: Accepts an optional `timeout` parameter (in milliseconds) to automatically remove the connected portal after the given duration

##### Extension Initialization (`initOnce`)

- Added `initOnce` for UI extensions to run one-time initialization instead of running on every node (globalExtensions only)
- Deprecated `initFunction` in favor of `initOnce`

#### Changes

##### UI module

- Improved TypeScript declarations across `UI`, `nodeMethods`, and `StyleEngine` (including `CSSFluent` and `ChildController` autocomplete)
- Updated built-in extensions (`components`, `effects`, `overlays`) to use `initOnce`
- Fixed an issue related to native event removal

##### Loader module

- Minor bug fixes

## 1.4.0-alpha-2

## Important: This is an alpha release which means in future we can change implementation, add new feature, modify existing feature or remove a feature entirely without any notification

### UI module

#### New features

##### Views

In `UI` module `views` are special module that makes switching between different UI modes convenient

- `nodeMethods.child("view")`: Creates a new view element and returns a `View` object
- `View.newView(viewName)`: Creates a new view, `"default"` view is automatically created for you
- `View.switchView(viewName)`: Switches to the provided view
- `View.deleteView(tagName)`: Deletes given view 
- `View.on`: Attaches event listener to the view element
- `View.off`: De-attaches event listener to the view element
- `View.getView(viewName)`: Gives you access to a `view` with a method named `child`
  - `child(tagName)`: Creates the provided element and returns a [nodeMethods](./docs/modules/ui/node-methods.md) instance

##### Custom Event Listeners

Adds 5 new custom event listeners `"newchild", "ondelete", "viewchange", "newview", "deleteview"` which can be used with normal `nodeMethods.on` or `nodeMethods.off`.

- `newchild`: fires when a child element is created directly inside the attached element
- `ondelete`: fires when a child element is removed directly inside the attached element
- Currently there are only 3 events applicable to `Views`, and these events are exclusive to `Views`
  - `viewchange`: fires when a view is switched
  - `newview`: fires when a new view is created
  - `deleteview` fires when a view is deleted
  
#### Changes

##### UI module

- `nodeMethods.remove`: Now also removes stylesheet generated via the [StyleEngine](./docs/modules/ui/style-engine.md) for that element
- `nodeMethods.remove(preserveStyle,preserveVDOM)`: Receives 2 new boolean parameters, by default both are false
  - preserveStyle: removes the element but preserves the style. //Has nothing to do with [StyleEngine.cloneStyle](./docs/modules/ui/style-engine/clone-style.md)
  - preserveVDOM: removes the element but preserves its `vDOM`
  - `Note`: `View.switchView` uses `nodeMethods.remove(true,true)`


## 1.4.0-alpha-1

### New Module: Loader

- Loader module is an independent LiOS-Open module which uses vanilla JS to draw a beautiful loader using canvas api, its a class which provides following modes.
  - **`await`** or **`awaitInbound`**: Awaits for a callback function and displays an inward animation in the loader
  - **`awaitOutbound`**: Awaits for a callback function and displays an outward animation in the loader.
  - **`awaitStatic`**: Awaits for a callback function and displays a blink animation in the loader.
  - Proper documentation will be provided in next release.

## 1.3.4

### UI Module 

- **apiVersion:** 4 (unchanged)

#### Changes

- In StyleEngine, `installCSS` now installs CSS files before any of StyleEngine's rule-sheet which means now you can overwrite any CSS property added by `installCSS` using [StyleEngine](./docs/modules/ui/style-engine.md).

## 1.3.3

### Components Module

- Refactored `action-buttons` documentation. [Docs](./docs/modules/components/action-buttons.md)

## 1.3.2

### Components module

- Refactored `normal-buttons` [documentation](./docs/modules/components/normal-buttons.md);

## 1.3.1

### UI Module

#### Effects Extension

- Documented `effects` extension. [See](./docs/modules/ui/ui-extensions/effects.md).

## 1.3.0

### Overall changes

- Documentation refactored: We refactored most of the documentation across modules, we made sure non of the documentation are broke. Some leftover documentations will be refactored gradually.

### UI Module

#### New features

- `context` : Provides you powerful APIs to interact with internal `UI` module features. [Docs](./docs/modules/ui/ui-extensions/context.md)
- `StyleEngine.connect` : Provides fluent chaining API for styling. [Docs](./docs/modules/ui/style-engine/connect.md)
- `StyleEngine.cloneStyle` : Allows you to clone styles from one node to another and works across `UI` instances. [Docs](./docs/modules/ui/style-engine/clone-style.md)
- `StyleEngine.installCSS` : Provides a built in way to install CSS files with deduplication abilities. [Docs](./docs/modules/ui/style-engine/install-css.md)
- `Portals` : Create and mount a child node, out of visual hierarchy. [Docs](./docs/modules/ui/node-methods/portals.md)
- `Clear` : A `nodeMethods` able to clear contents of a node (non root). [Docs](./docs/modules/ui/node-methods/clear.md)
  
#### Changes

- Extensions now automatically installs their CSS.
- Now you have option to install extensions either per instance on globally. [See](./docs/modules/ui/ui-extensions/extensions.md)
- Updated implementation of [overlays](./docs/modules/ui/ui-extensions/overlays.md) extension.
- Moved `UIExtensions` away from [modules](./getting-started.md#modules-table) table to its [own page]((./docs/modules/ui/ui-extensions/standaed-extensions.md))
- Proper documentation for building an extension. [Docs](./docs/modules/ui/ui-extensions/extensions.md)
  
>**Note:** Some features are yet to be documented.


## 1.2.1

### New Module : Effects

- Available to be used with both `CSS` (standalone) or `JS` depends on [UI module](./docs/modules/ui.md).
- For more information [read documentation](./docs/modules/effects.md)

## 1.2.0

### New Features

- New nodeMethod, svg(): It is a shorthand for child("svg").parse(svgString), this nodeMethods automatically creates a new child and parses an svg element from an svg string.
- New elementMethods for `svg` tag, parse(svgString): It parses an `svgElement` in empty `svg` element from a singlr `svgString` as a parameter.

## 1.1.0

### Bugfixes

- In `components`, the JS module: Fixed a bug in table where `cell` was returning `elements` instead of `rows`.

### New Features

- In `ui` module: Added new element methods for various tags, for example `img` tag has `src`, `alt`, and `title` properties. You can find more about these methods in the [Element Methods: img](docs/modules/ui/node-methods/elementMethods.md) documentation. 
- In `ui` module: Added new set of getters called `aboutElements` which returns read-only properties of the element such as `tagName`, `children` etc. You can find more about these methods in the [About Elements](docs/modules/ui/about-elements.md) documentation.
  
### Improvements (Breaking Changes)

- In `ui` module: Replaced the previous style() system with a CSSOM-based StyleEngine supporting persistent rule mapping and pseudo-state styling. You can find more about the new style methods in the [Style Methods](docs/modules/ui/node-methods/style.md) documentation.
