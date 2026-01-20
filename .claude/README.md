# Claude Code Configuration

This directory contains Claude Code configuration for the Art Deco Todo Calendar project.

## Plugins

### frontend-design@claude-plugins-official

This project uses the official Anthropic `frontend-design` plugin to create distinctive, production-grade frontend interfaces with Art Deco aesthetics.

**Features:**
- Bold geometric design patterns
- Luxurious gold and ivory color palette
- Distinctive typography (Playfair Display + Cormorant Garamond)
- Elegant animations and micro-interactions
- Art Deco ornamental elements

## Configuration Files

### Core Configuration
- `settings.local.json` - Local Claude Code settings including enabled plugins
- `../.mcp.json` - MCP server configuration for Playwright integration

### Custom Commands

#### `/quick-visual-check` (or `/qvc`)
Fast UI verification workflow for immediate post-implementation checks.

**Features:**
- Navigate to modified page/component
- Capture screenshot at desktop viewport (1440px)
- Check browser console for errors/warnings
- Test primary user interactions
- Report findings with visual evidence

**Usage:**
```
/qvc Check the new todo creation modal
/quick-visual-check Verify the updated button styles on the calendar page
```

#### `/design-review`
Comprehensive design review command for pre-merge validation.

**Features:**
- Full accessibility audit
- Mobile responsiveness check
- Edge case testing
- Visual regression detection
- Design consistency verification

**Usage:**
```
/design-review
```

### Custom Agents

#### `design-review-agent`
Specialized agent for thorough design validation before deployment.

**Capabilities:**
- Automated Playwright testing across viewports
- Screenshot comparison
- Console error detection
- Accessibility compliance checking
- Performance monitoring

Access via the design-review command or invoke directly for design-related tasks.

## Usage

When working on this project with Claude Code, the frontend-design plugin will automatically provide guidance for:
- Creating Art Deco UI components
- Maintaining design consistency
- Implementing geometric patterns and golden ratio layouts
- Adding elegant animations and transitions

## Design Philosophy

This project follows Art Deco design principles:
- **Symmetry & Geometry**: Sharp angles, geometric shapes, and structured layouts
- **Luxury Materials**: Gold accents, rich colors, and elegant typography
- **Bold Contrasts**: High contrast between light and dark elements
- **Ornamental Details**: Diamond ornaments (◆), decorative borders, and elegant dividers
- **Typography**: Distinctive serif fonts with wide letter spacing

For more details about the Art Deco implementation, see the main project README.
