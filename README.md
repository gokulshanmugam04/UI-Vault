# UI Vault

## 001 / Morph Stepped Progress
Open UI-Vault.html offline. Saved Components lists all installed examples. Star a component to add it to Favourites or use Mark to assign a custom label in Marked. Both are independent and saved locally in this browser for this file. The references export covers links only. Its plain JavaScript demo shares the component stylesheet and illustrates the Angular behavior. Use Export to keep a JSON backup of your saved references. Browser storage for local files can vary by browser and file location. Import merges links. References are ideas, not installed components.

### Angular 19 integration
Copy morph-progress into the shared UI library's source directory. Export MorphProgressComponent from the library public entry point using the appropriate relative path. Import it in the consuming standalone component's imports array or an NgModule imports array. Keep the gallery outside production routes. No new dependencies.

Declare a writable number field completed = 0 in the parent. For the demo use

<ui-morph-progress [steps]="4" [(completed)]="completed">
  <p>{{ completed }} of 4 complete</p>
</ui-morph-progress>

For validated workflows bind [completed]="completed" [showControls]="false" and update completed after each successful operation. The projected content belongs to your parent screen. The finished output fires on the last internal Next only. It does not submit a form. Supply a localized label via the label input. Built-in button text is English.

Steps are limited to 1–12. Completed counts finished steps from zero. Bind --mp-accent, --mp-on-accent, --mp-track, --mp-muted, --mp-button and --mp-button-text on the host to existing design tokens. Choose accessible color pairs. Defaults are illustrative. No Figma assets are bundled.

Run the shared library Karma target with ng test <project-name> --watch=false and the normal workspace build and architecture checks after integration. Tests are supplied but unexecuted.
Reference https://www.hover.dev/components/progress#morph-stepped-progress

## 002 / Chip Tabs

Copy chip-tabs into the Angular 19 library, export ChipTabsComponent and import it in the parent. Declare section = 0 and use

<ui-chip-tabs [tabs]="['Home', 'Search', 'About', 'FAQ']" [(selected)]="section" label="View" />

The selection is a zero-based index. Render the corresponding content in the parent. This single-choice control uses radio semantics with arrow keys, Home and End. Defaults suit a dark surface. Override --chip-accent, --chip-on-accent, --chip-hover and --chip-text on the host. No extra dependencies.

Reference https://www.hover.dev/components/tabs#chip-tabs

## 003 / Slide-In Notifications

Import SlideInNotificationsComponent in your standalone parent. Call show(message, duration) with milliseconds. The default is 5000. Use 0 to keep the message until dismissed.

<ui-slide-in-notifications #alerts />
<button type="button" (click)="alerts.show('Saved')">Notify</button>

Reference https://www.hover.dev/components/notifications#slide-in-notifications

## 004 / Shuffle Sort Table

Import ShuffleSortTableComponent in your standalone parent. Pass a TeamMember array with unique emails or omit members for sample data. Click a column heading to sort and click again to reverse. This independent implementation uses initials for offline display.

<ui-shuffle-sort-table [members]="team" />

Reference https://www.hover.dev/components/tables#shuffle-sort-table

## 005 / Slider Toggle

Import SliderToggleComponent in your standalone parent. Set darkMode = false in the parent and bind it to the theme of your page.

<ui-slider-toggle [(dark)]="darkMode" />

Reference https://www.hover.dev/components/toggles#slider-toggle

## 006 / Support Inbox

Import SupportInboxComponent and use <ui-support-inbox [tickets]="tickets" [dark]="darkMode" />. Omit tickets to display sample data. Provide unique numeric IDs. The default queue shows active tickets assigned to you. All combines open and pending tickets. Search by requester, subject or ticket number. Pagination uses four records per page. This example runs locally with no backend.

Reference https://www.hyperui.dev/components/templates/support-inbox/#component-1-dark

## 007 / Menu

Import MenuComponent. Use <ui-menu [(selected)]="activeId" /> with activeId = "" in the parent. For the nested example import workspaceMenu and expose it as items in the parent, then use <ui-menu [items]="items" layout="responsive" size="md" [(selected)]="activeId" />. Use unique IDs. Selection returns an ID for your parent to handle. Supports one submenu level, sizes xs through xl, vertical, horizontal and responsive layouts, and [dark]. No daisyUI or Tailwind installation required.

Reference https://daisyui.com/components/menu/

## 008 / Kanban Stacked Frame

Angular adaptation of ReUI @reui/c-kanban-4. Import KanbanComponent and use <ui-kanban [(columns)]="board" /> with board = sampleBoard() in your parent. Supply unique column titles and card IDs. Progress is independent of column placement. Drag onto cards to reorder or onto a column background to append. The number selector changes column order. Card selectors change the destination column. Save columnsChange in the parent if persistence is needed. Preview changes reset on reload.

Reference https://reui.io/components/kanban/c-kanban-4
Original shadcn command for a compatible project

pnpm dlx shadcn@latest add @reui/c-kanban-4
