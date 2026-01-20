# Design Review Command

**Invocation**: `/design-review` or `@agent-design-review`

**Purpose**: Trigger comprehensive UI/UX quality assessment using the Design Review Agent

---

## What It Does

Launches a systematic 7-phase design review process:

1. **Preparation** - Identifies changes and starts live environment
2. **Interaction Testing** - Validates user flows work correctly
3. **Responsiveness** - Tests across mobile/tablet/desktop viewports
4. **Visual Consistency** - Checks design system adherence
5. **Accessibility** - Ensures WCAG 2.1 AA compliance
6. **Robustness** - Tests edge cases and error handling
7. **Final Validation** - Console errors, network, and polish check

---

## Usage Examples

### Full Review (All Components)
```
/design-review
```

### Targeted Review
```
@agent-design-review Please review the new calendar view component
```

```
@agent-design-review Focus on mobile responsiveness of the todo list
```

```
@agent-design-review Check accessibility of the date picker modal
```

---

## Expected Output

The agent will provide categorized feedback:

- 🚨 **Blockers**: Must fix before merge
- 🔴 **High Priority**: Should fix before merge
- 🟡 **Medium Priority**: Nice to have improvements
- 🟢 **Nitpicks**: Optional polish

Each issue includes:
- Clear description of the problem
- Visual evidence (screenshots where applicable)
- Suggested solution
- Code location reference

---

## When to Use

✅ **Use this command when**:
- Implementing new UI components
- Refactoring existing designs
- Before merging UI-related PRs
- After design system updates
- When users report UI issues

❌ **Don't use this command for**:
- Backend-only changes
- API endpoint modifications
- Database schema updates
- Non-visual bug fixes

---

## Prerequisites

1. **Dev server running**: App must be accessible at `http://localhost:3001`
2. **Playwright MCP configured**: Ensure `.mcp.json` has Playwright server setup
3. **Recent changes**: Best used after making UI modifications

---

## Tips

- The agent prioritizes live testing over static code analysis
- Screenshots are automatically captured for visual issues
- Accessibility tree snapshots help identify WCAG violations
- Console and network logs are checked automatically

---

**Pro Tip**: Run this before creating pull requests to catch design issues early!
