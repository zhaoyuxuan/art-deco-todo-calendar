# Using Claude Code with Playwright for Testing

This guide explains how to use Claude Code's built-in Playwright capabilities to test the Todo Calendar App.

## Overview

Claude Code has native Playwright integration through MCP (Model Context Protocol) tools. This means you can ask Claude to test your application using natural language, and it will use Playwright to interact with your app through a real browser.

## Prerequisites

1. Your development server must be running:
   ```bash
   npm run dev
   ```

2. Ensure the Playwright browser is installed (Claude will prompt if needed):
   - Claude can install the browser automatically if missing
   - The browser type is configured in `.mcp.json`

## How to Use Playwright with Claude

### Basic Testing Workflow

Simply ask Claude to test features in natural language. For example:

```
"Can you test the todo creation feature?"
"Test if I can mark a todo as complete"
"Navigate to the app and take a screenshot"
"Test the calendar navigation and verify todos appear on the correct dates"
```

Claude will:
1. Navigate to your application (usually http://localhost:3000)
2. Take accessibility snapshots to understand the page structure
3. Interact with elements (click, type, drag, etc.)
4. Verify functionality
5. Report results back to you

### Available Playwright Capabilities

Claude has access to these Playwright tools:

#### Navigation & Page Management
- **Navigate to URL**: Open pages and follow links
- **Go back**: Navigate to previous pages
- **Manage tabs**: Create, close, or switch between browser tabs
- **Resize browser**: Test responsive designs at different viewport sizes

#### Page Inspection
- **Take screenshots**: Capture full page or specific elements (PNG/JPEG)
- **Accessibility snapshots**: Get semantic page structure for interaction
- **Console messages**: View browser console logs (error, warning, info, debug)
- **Network requests**: Monitor HTTP requests and responses

#### User Interactions
- **Click elements**: Single click, double click, right click with modifiers
- **Type text**: Enter text into form fields
- **Press keys**: Keyboard shortcuts and special keys
- **Fill forms**: Populate multiple form fields at once
- **Select options**: Choose from dropdowns
- **Upload files**: Test file upload functionality
- **Drag and drop**: Move elements around (great for testing the calendar drag-and-drop!)
- **Hover**: Trigger hover states

#### Advanced Features
- **Execute JavaScript**: Run custom code in the page context
- **Handle dialogs**: Accept/dismiss alerts, confirms, and prompts
- **Wait for conditions**: Wait for text to appear/disappear or time to pass
- **Run Playwright code**: Execute complete Playwright test scenarios

## Testing Examples for This App

### Example 1: Test Todo Creation

```
"Please test creating a new todo:
1. Navigate to http://localhost:3000
2. Click the 'Add Todo' or 'New Todo' button
3. Fill in the form with title 'Test Todo' and description 'Testing with Claude'
4. Select today's date
5. Submit the form
6. Verify the todo appears on the calendar"
```

### Example 2: Test Todo Completion

```
"Navigate to the app and test marking a todo as complete:
1. Find a todo on the calendar
2. Click the checkbox to mark it complete
3. Verify the todo shows as completed (check for strikethrough or visual change)"
```

### Example 3: Test Calendar Navigation

```
"Test the calendar navigation:
1. Navigate to the calendar view
2. Click the 'Next Month' button
3. Take a screenshot
4. Click 'Previous Month' to go back
5. Verify we returned to the current month"
```

### Example 4: Test Backlog View

```
"Test the backlog functionality:
1. Navigate to the backlog page
2. Take a screenshot
3. Verify undated todos appear in the backlog
4. Test creating a todo without a due date"
```

### Example 5: Test Drag and Drop (when implemented)

```
"Test dragging a todo to a different date:
1. Navigate to the calendar
2. Find a todo on one date
3. Drag it to another date
4. Verify it now appears on the new date"
```

### Example 6: Responsive Design Testing

```
"Test the mobile responsive design:
1. Resize the browser to 375x667 (iPhone size)
2. Navigate to the app
3. Take a screenshot
4. Test that the todo form still works on mobile
5. Resize back to 1920x1080"
```

## Debugging Failed Tests

If a test fails, you can ask Claude to:

1. **Check console errors**:
   ```
   "Check the browser console for any errors"
   ```

2. **View network requests**:
   ```
   "Show me the network requests that failed"
   ```

3. **Take screenshots**:
   ```
   "Take a screenshot of the current state"
   ```

4. **Get accessibility snapshot**:
   ```
   "Show me the current page structure"
   ```

## Best Practices

1. **Always start with the dev server running**: Ensure `npm run dev` is running before testing

2. **Be specific with instructions**: The more specific you are, the better Claude can test:
   - Good: "Click the button with text 'Add Todo' and fill in the title field"
   - Less good: "Add a todo"

3. **Test incrementally**: Test one feature at a time for clearer results

4. **Use screenshots for verification**: Ask Claude to take screenshots to verify visual changes

5. **Check console and network**: If something doesn't work, ask Claude to check console errors and network requests

6. **Test different states**: Test with empty state, with data, with errors, etc.

## Common Testing Scenarios

### Test Complete User Flow
```
"Test the complete user journey:
1. Navigate to the app
2. Create 3 todos with different due dates
3. Navigate the calendar to see them on different dates
4. Mark one todo as complete
5. Delete one todo
6. Take screenshots at each step"
```

### Test Error Handling
```
"Test form validation:
1. Try to create a todo with an empty title
2. Verify an error message appears
3. Try to create a todo with only spaces in the title
4. Verify validation works correctly"
```

### Performance Testing
```
"Test with multiple todos:
1. Create 20 todos across different dates
2. Navigate through different months
3. Check console for any performance warnings
4. Verify the calendar renders smoothly"
```

## Playwright Configuration

The Playwright configuration is managed in `.mcp.json`. You can check or modify:
- Browser type (chromium, firefox, webkit)
- Headless mode
- Default viewport size
- Other Playwright settings

## Tips for Working with Claude

- Claude can run multiple tests in sequence - just describe all the steps
- You can ask Claude to write test scripts that you can save for later
- Claude can help debug issues by inspecting the page state
- Use natural language - you don't need to know Playwright syntax
- Claude can take screenshots and save them to files for documentation

## Example: Complete Test Session

```
"Let's do a complete test of the todo app:

1. First, navigate to http://localhost:3000 and take a screenshot
2. Create a new todo titled 'Dentist Appointment' for tomorrow
3. Create another todo titled 'Team Meeting' for next Monday
4. Navigate to next month and create a todo there
5. Go back to this month
6. Mark the 'Dentist Appointment' as complete
7. Take a final screenshot showing all changes
8. Show me any console errors if there are any"
```

Claude will execute all these steps and report back with results, screenshots, and any issues found.

## Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Claude Code Documentation](https://github.com/anthropics/claude-code)
- [MCP Playwright Server](https://github.com/microsoft/playwright-mcp)

## Questions?

Just ask Claude! For example:
- "What Playwright capabilities do you have?"
- "How can I test the drag and drop feature?"
- "Can you explain how to test form validation?"
- "Show me the current state of the app"
