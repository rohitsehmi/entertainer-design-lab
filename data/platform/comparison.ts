import type { DecisionPresentation, DecisionVariant } from "@/components/product/types";

export const platformApproaches = [
  {
    id: "ios",
    name: "iOS-style",
    presentation: "sheet" as DecisionPresentation,
    variant: "ios" as DecisionVariant,
    runs: false,
    points: [
      { label: "Convention", text: "An action sheet. The action and Cancel sit in separate groups, with a grabber above." },
      { label: "Accessibility", text: "This browser dialog keeps focus inside, and Escape closes it. VoiceOver on a phone was not used." },
      { label: "Gesture", text: "A system sheet can be dragged away. This drawing cannot. Not now and Escape are the way out." },
      { label: "Engineering", text: "On Apple platforms this is one system component. A custom sheet means owning the drag, the detent and the safe area." },
      { label: "Brand", text: "System type and colour, unless you restyle them. Restyling fights the platform." },
      { label: "Limit", text: "A browser drawing of the pattern. Not SwiftUI and not UIKit. The iPhone session is an observation, not this sketch." },
    ],
    snippetTitle: "SwiftUI sketch",
    snippetLimit: "Uncompiled. Not run.",
    snippet: `confirmationDialog("Redeem this offer?", isPresented: $open) {
  Button("Redeem") { confirm() }
  Button("Not now", role: .cancel) { }
} message: {
  Text("A proposed decision.")
}`,
  },
  {
    id: "android",
    name: "Android-style",
    presentation: "dialog" as DecisionPresentation,
    variant: "android" as DecisionVariant,
    runs: false,
    points: [
      { label: "Convention", text: "A centered dialog. The title starts at the leading edge. The actions are text buttons at the end." },
      { label: "Accessibility", text: "The same browser dialog. TalkBack was not used." },
      { label: "Gesture", text: "The system back gesture dismisses a dialog. Here, Escape and Not now stand in for it. Back was not tested." },
      { label: "Engineering", text: "A system dialog is small to keep. A custom sheet is where the cost goes." },
      { label: "Brand", text: "This frame uses Marquee colour, not Material." },
      { label: "Limit", text: "A browser drawing. Compose and Views were not compiled. The Pixel session is an observation, not this sketch." },
    ],
    snippetTitle: "Compose sketch",
    snippetLimit: "Uncompiled. Not run.",
    snippet: `AlertDialog(
  onDismissRequest = onClose,
  title = { Text("Redeem this offer?") },
  text = { Text("A proposed decision.") },
  confirmButton = { TextButton(onClick = onConfirm) { Text("Redeem") } },
  dismissButton = { TextButton(onClick = onClose) { Text("Not now") } },
)`,
  },
  {
    id: "brand",
    name: "Branded custom",
    presentation: "dialog" as DecisionPresentation,
    variant: "brand" as DecisionVariant,
    runs: true,
    points: [
      { label: "Convention", text: "The Marquee dialog. A strong border, Marquee type, a filled action and a secondary action." },
      { label: "Accessibility", text: "Focus stays inside. Escape closes it. An error is an alert." },
      { label: "Gesture", text: "Button and Escape only. No drag handle." },
      { label: "Engineering", text: "One web component. Any other platform needs its own shell around the same words." },
      { label: "Brand", text: "The action colour is a semantic token, so a product theme can change it without a second component." },
      { label: "Limit", text: "This is the version that runs in this browser." },
    ],
    snippetTitle: "Web, running",
    snippetLimit: "This is the dialog on this page.",
    snippet: `<DecisionDialog
  presentation="dialog"
  variant="brand"
  title="Redeem this offer?"
  onClose={close}
  onConfirm={confirm}
/>`,
  },
  {
    id: "hybrid",
    name: "Hybrid",
    presentation: "dialog" as DecisionPresentation,
    variant: "brand" as DecisionVariant,
    runs: true,
    points: [
      { label: "Convention", text: "One contract, and a shell per platform. Show the decision opens the web shell." },
      { label: "Accessibility", text: "The contract has a title, a description, two actions and an error. Each platform still maps those to its own focus rules. Only the web mapping was tried." },
      { label: "Gesture", text: "The contract has no drag. A platform can add one without changing the words." },
      { label: "Engineering", text: "The contract is the small part. The shells are the cost." },
      { label: "Brand", text: "The words stay put. The shell carries the platform, or the brand." },
      { label: "Limit", text: "The SwiftUI, UIKit, Compose and React Native sketches were not compiled and not run." },
    ],
    snippetTitle: "React Native sketch",
    snippetLimit: "Uncompiled. The shell inside the modal is still yours to build.",
    snippet: `<Modal visible={open} transparent onRequestClose={onClose}>
  {/* title, body, Redeem, Not now */}
</Modal>`,
  },
] as const;

export type PlatformApproachId = (typeof platformApproaches)[number]["id"];

export const platformContract = [
  { role: "Title", web: "Heading", swift: "Text", uikit: "title", compose: "title", native: "Your title" },
  { role: "Body", web: "Description", swift: "message", uikit: "message", compose: "text", native: "Your body" },
  { role: "Confirm", web: "Button", swift: "Button", uikit: "UIAlertAction .default", compose: "TextButton", native: "Pressable" },
  { role: "Dismiss", web: "close, Escape", swift: "cancel", uikit: ".cancel", compose: "onDismissRequest", native: "onRequestClose" },
  { role: "Error", web: "alert", swift: "Not in the sketch", uikit: "Not in the sketch", compose: "Not in the sketch", native: "Not in the sketch" },
  { role: "Focus", web: "Dialog traps it", swift: "Not tested", uikit: "Not tested", compose: "Not tested", native: "Not tested" },
] as const;

export const uikitSketch = `let sheet = UIAlertController(
  title: "Redeem this offer?",
  message: "A proposed decision.",
  preferredStyle: .actionSheet
)
sheet.addAction(UIAlertAction(title: "Redeem", style: .default) { _ in confirm() })
sheet.addAction(UIAlertAction(title: "Not now", style: .cancel))`;
