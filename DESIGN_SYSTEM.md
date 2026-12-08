# PennyWise Budgeting App — Mini Design System

## 1. Purpose
PennyWise is a sample personal budgeting interface. This mini design system defines reusable colors, typography, spacing, and UI components so that screens look consistent.

## 2. Color palette
| Token | Hex | Usage |
|---|---|---|
| Primary | `#245B4A` | Main actions, links, key highlights |
| Soft green | `#E8F2ED` | Subtle backgrounds and selected states |
| Accent | `#F2B84B` | Reminders and attention indicators |
| Text | `#26332E` | Main text |
| Surface | `#F6F8F6` | Page background |
| White | `#FFFFFF` | Cards and input surfaces |

Use the primary green for important actions. Do not use color alone to communicate a financial status; pair it with a label or icon.

## 3. Typography
- Font families: Manrope for headings and DM Sans for body text (with sans-serif fallbacks).
- Page heading: approximately 38–58 px, bold.
- Section heading: 30 px, bold.
- Component heading: 17 px, bold.
- Body: 16 px.
- Caption: 11–13 px.
- Keep text readable and use short labels.

## 4. Spacing, borders and shape
- Base spacing scale: 8 px; use 8, 16, 24 and 32 px where possible.
- Cards: 16 px corner radius.
- Inputs and buttons: 10 px corner radius.
- Use subtle borders and shadows; leave enough whitespace between groups.

## 5. Reusable components
- Primary button: dark green background, white text; use for the main action.
- Secondary button: pale green background, dark green text; use for a supporting action.
- Text button: for low-emphasis navigation actions.
- Text input and select: visible label, clear border, comfortable height.
- Summary card: highlights one financial metric with a short supporting label.
- Status badge: green for positive status and amber for caution; always include descriptive text.
- Notice: use a colored left border and a short, actionable message.

## 6. Usage guidelines
1. Use the same color and typography tokens across every screen.
2. Keep one primary action visually strongest on each screen.
3. Use consistent spacing and corner radii.
4. Keep form labels visible; do not rely only on placeholder text.
5. Format currency consistently and identify the currency (₹ in this sample).
6. Use status text such as “Within budget” in addition to color.
7. Check the layout at desktop and mobile widths.

## 7. Applying the system to existing screens
Update existing budgeting screens by replacing one-off colors, font sizes, button styles, card shapes, and spacing with the tokens and reusable components defined above. Keep the screen's existing content and functionality unchanged while applying the shared visual rules.

## 8. Share with the team
Share this folder or its GitHub repository with teammates. Ask contributors to reuse the documented tokens and components rather than creating new styles for the same purpose.
