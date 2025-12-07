# UI Context and Design Guidelines

This document outlines the UI design guidelines for the AI Freelancing Strategy module.

## Design System

### Typography
- **Primary Font**: Sora
- **Font Weights**: 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
- **Base Font Size**: 14px
- **Headings**: 
  - H1: 24px, Weight 600
  - H2: 18px, Weight 600
  - H3: 16px, Weight 600

### Color Palette
- **Primary Text**: #1a1a1a
- **Secondary Text**: #666
- **Tertiary Text**: #999
- **Background**: #ffffff
- **Border**: #e5e5e5
- **Hover Background**: #f5f5f5
- **Primary Button**: #1a1a1a (background), #ffffff (text)

### Spacing
- **Small**: 8px
- **Medium**: 16px
- **Large**: 24px
- **XLarge**: 32px

### Components

#### Header
- Height: 64px
- Padding: 16px 24px
- Border bottom: 1px solid #e5e5e5

#### Sidebar
- Width: 80px
- Icons: 24x24px
- Active state: Background #f0f0f0

#### Chat Interface
- Message bubbles: Max width 75%
- User messages: Dark background (#1a1a1a)
- System messages: Light background (#f5f5f5)
- Border radius: 16px (4px on bottom corners)

#### Strategy Cards
- Border: 1px solid #e5e5e5
- Border radius: 12px
- Padding: 24px
- Hover: Border color change + subtle shadow

#### Buttons
- Primary: #1a1a1a background, white text
- Border radius: 8px (cards), 24px (input), 50% (icon buttons)
- Hover: Darker shade (#333)

### Layout
- Two-column layout: Chat (40%) + Strategies (60%)
- Responsive: Stacks vertically on mobile (< 1024px)
- Sidebar: Fixed width on left

### Interactions
- Smooth transitions: 0.2s
- Hover states on all interactive elements
- Loading states with animated dots
- Disabled states with reduced opacity

## Implementation Notes

All components follow these guidelines and use the Sora font family. The design emphasizes:
- Clean, modern aesthetics
- Clear visual hierarchy
- Intuitive navigation
- Responsive behavior
- Accessibility (ARIA labels, keyboard navigation)

