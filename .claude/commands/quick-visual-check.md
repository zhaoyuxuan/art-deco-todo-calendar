# Quick Visual Check Command

**Invocation**: `/quick-visual-check` or `/qvc`

**Purpose**: Fast UI verification workflow for immediate post-implementation checks

---

## What It Does

Performs a lightweight, focused visual inspection:

1. **Navigate** to the modified page/component
2. **Capture Screenshot** at desktop viewport (1440px)
3. **Check Console** for errors/warnings
4. **Quick Interaction Test** (clicks, form fills)
5. **Report Findings** with visual evidence

---

## Workflow

```
Step 1: Identify the component/page that changed
Step 2: Navigate to http://localhost:3001/<path>
Step 3: Take screenshot at 1440px viewport
Step 4: Check browser console for errors
Step 5: Test primary user interaction
Step 6: Report visual compliance & issues
```

---

## Usage Examples

### After Creating a New Component
```
/qvc Check the new todo creation modal
```

### After Styling Changes
```
/quick-visual-check Verify the updated button styles on the calendar page
```

### After Bug Fix
```
/qvc Confirm the date picker overflow issue is resolved
```

---

## Key Playwright Commands Used

- `mcp__playwright__browser_navigate` - Go to target page
- `mcp__playwright__browser_resize` - Set viewport to 1440px width
- `mcp__playwright__browser_take_screenshot` - Capture visual state
- `mcp__playwright__browser_console_messages` - Check for errors
- `mcp__playwright__browser_click` / `browser_type` - Test interactions
- `mcp__playwright__browser_snapshot` - Get accessibility tree (if needed)

---

## Design Compliance Checklist

Quick checks to perform:

- [ ] **Visual Hierarchy**: Important elements stand out
- [ ] **Consistency**: Matches existing design patterns
- [ ] **Responsiveness**: Looks good at 1440px desktop
- [ ] **Accessibility**: Focus states visible, semantic HTML
- [ ] **Performance**: No console errors, fast interactions
- [ ] **Polish**: Transitions smooth, spacing consistent

---

## When to Use

✅ **Use for rapid checks**:
- Immediately after making UI changes
- Smoke testing before detailed review
- Quick validation of bug fixes
- Verifying visual regressions

🔄 **Then escalate to full review**:
- Use `/design-review` for comprehensive pre-merge validation
- Full review includes mobile, accessibility, edge cases

---

## Example Output

```
✅ Quick Visual Check Results

Page: Todo Calendar - Home
Viewport: 1440px Desktop
Screenshot: Captured at /screenshots/todo-home-1737320123.png

Findings:
✅ No console errors
✅ Primary interaction (add todo) works correctly
✅ Visual design matches component library
⚠️  Minor: Button hover state could be more pronounced

Recommendation: Ready for detailed review with /design-review
```

---

## Tips

- **Fast Feedback Loop**: Run this after every UI change during development
- **Screenshot Evidence**: Visual proof makes communication clearer
- **Console Monitoring**: Catch JavaScript errors early
- **Not a Replacement**: Still run full `/design-review` before merging

---

**Pro Tip**: Bind this to a git hook or pre-commit script for automatic visual checks!
