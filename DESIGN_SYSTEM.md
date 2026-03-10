# Fuji Realty Cambodia - Design System

## Brand Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Primary Dark | #3a3a3a | rgb(58, 58, 58) | Header background, dark text |
| Primary Text | #363636 | rgb(54, 54, 54) | Body text, section titles |
| White | #FFFFFF | rgb(255, 255, 255) | Background, light text |
| Accent Blue | #3b5bdb | rgb(59, 91, 219) | "FOR RENT" badge |
| Accent Purple | #9c36b5 | rgb(156, 54, 181) | "FEATURED" badge |
| Accent Green | #51a000 | rgb(81, 160, 0) | Price text, "Detail" button |
| Button Tan | #d4c5a0 | rgb(212, 197, 160) | Search button, Detail button background |
| Highlight Lime | #7cfc00 | rgb(124, 252, 0) | Accent highlights, hover states |
| Light Gray | #f5f5f5 | rgb(245, 245, 245) | Section backgrounds |

## Typography

### Font Stack
Primary: System fonts (Segoe UI, Roboto, Ubuntu, Cantarell, sans-serif)

### Heading Styles
- **H1 (Hero Title)**: 40px, weight 500, white, line-height 1.2
- **H2 (Section Title)**: 30px, weight 500, dark gray (#363636), line-height 1.3
- **H3 (Card Title)**: 18px, weight 700, white, line-height 1.4
- **H4 (Subtitle)**: 16px, weight 500, dark gray, line-height 1.4

### Body Text
- **Regular**: 14-16px, weight 400, dark gray (#363636)
- **Small**: 12px, weight 400, dark gray
- **Label**: 12px, weight 600, uppercase, dark gray

## Component Styles

### Navigation Bar
- **Height**: 60px
- **Background**: #3a3a3a
- **Text Color**: White
- **Logo**: Circular badge (60px × 60px)
- **Menu Items**: Horizontal layout, 16px font, 20px spacing

### Hero Section
- **Height**: 400-500px
- **Background**: Full-width image with overlay
- **Overlay**: Semi-transparent dark (rgba(0, 0, 0, 0.3))
- **Content**: Centered, white text

### Search Bar
- **Layout**: Horizontal, 4 columns (Location, Type, Location, Button)
- **Background**: White with subtle shadow
- **Input Fields**: 
  - Height: 40px
  - Border: 1px solid #ddd
  - Border-radius: 4px
  - Padding: 8px 12px
- **Buttons**:
  - Height: 40px
  - Border-radius: 4px
  - Font-size: 14px

### Property Card
- **Width**: 25% (4-column grid)
- **Background**: White
- **Border**: 1px solid #e0e0e0
- **Border-radius**: 4px
- **Shadow**: 0 2px 8px rgba(0, 0, 0, 0.1)
- **Image Height**: 200px
- **Badges**: Positioned top-left and top-right
- **Content Padding**: 12px
- **Price Color**: #51a000 (green)

### Category Card
- **Width**: 10% (10-column grid)
- **Height**: 250px
- **Background**: Image with overlay
- **Overlay**: Semi-transparent dark (rgba(0, 0, 0, 0.4))
- **Text**: Centered, white, 18px bold
- **Icon**: Centered above text

### Badge Styles
- **FOR RENT**: Blue (#3b5bdb) background, white text, 10px padding, 4px border-radius
- **FEATURED**: Purple (#9c36b5) background, white text, 10px padding, 4px border-radius

### Button Styles
- **Primary**: Tan (#d4c5a0) background, dark text, 8px 16px padding, 4px border-radius
- **Secondary**: White background, dark border, 8px 16px padding, 4px border-radius
- **Hover**: Slightly darker shade, subtle shadow

## Spacing System

- **XS**: 4px
- **S**: 8px
- **M**: 16px
- **L**: 24px
- **XL**: 32px
- **2XL**: 48px
- **3XL**: 64px

## Section Spacing

- **Section Padding**: 48px top/bottom, 24px left/right (responsive)
- **Section Gap**: 32px between sections
- **Container Max-width**: 1200px

## Grid System

- **Desktop**: 4-column grid for properties, 10-column for categories
- **Tablet**: 2-3 column grid
- **Mobile**: Single column
- **Gap**: 16px between columns

## Responsive Breakpoints

- **Mobile**: 0px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

## Shadow System

- **Subtle**: 0 1px 3px rgba(0, 0, 0, 0.08)
- **Medium**: 0 2px 8px rgba(0, 0, 0, 0.1)
- **Large**: 0 4px 16px rgba(0, 0, 0, 0.15)

## Border Radius

- **XS**: 2px
- **S**: 4px
- **M**: 8px
- **L**: 12px
- **XL**: 16px
- **Full**: 9999px

## Animation & Transitions

- **Hover**: 200ms ease-in-out
- **Click**: 100ms ease-in-out
- **Page Load**: 300ms ease-out
- **Fade In**: opacity 0 → 1 over 300ms
- **Slide Up**: translateY(10px) → 0 over 300ms
