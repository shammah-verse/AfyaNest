# Animation and Authentication Flow Implementation Guide

## Overview
This document outlines the changes made to implement Animate On Scroll (AOS) functionality and a unified authentication flow for the AfyaNest website.

---

## Part 1: Animate on Scroll (AOS) Implementation

### Installation
AOS library has been installed via npm:
```bash
npm install aos
```

### Initialization
AOS has been initialized in `src/main.tsx` with the following settings:
- **Duration**: 800ms
- **Easing**: ease-in-out
- **Once**: false (animations repeat when scrolling back)
- **Mirror**: true (animate on scroll down and up)

```typescript
AOS.init({
  duration: 800,
  easing: 'ease-in-out',
  once: false,
  mirror: true,
})
```

### AOS Hook
A custom hook `useAOS()` has been created in `src/Hooks/useAOS.ts` to refresh AOS animations when routes change. This is used in `RootLayout.tsx`.

### Using AOS in Components
To add animations to any component, use the `data-aos` attribute:

**Basic animation:**
```tsx
<div data-aos="fade-up">Content</div>
```

**With delay (staggered animations):**
```tsx
<div data-aos="fade-up" data-aos-delay={index * 100}>Content</div>
```

**Common AOS animations:**
- `fade-up` - Fade in while moving up
- `fade-down` - Fade in while moving down
- `fade-left` - Fade in from right to left
- `fade-right` - Fade in from left to right
- `zoom-in` - Zoom in animation
- `slide-up` - Slide up animation
- `flip-left` - Flip animation from left
- `flip-right` - Flip animation from right

### Animated Components
The following components have been updated with AOS animations:

1. **DescNums** (`src/Components/Main/Home/DescNums.tsx`)
   - Animation: `fade-up` with staggered delays
   - Each card animates sequentially from left to right

2. **Doctor cards** (`src/Components/Main/Doctors/Doctor.tsx`)
   - Animation: `fade-up`

3. **Service items** (`src/Components/Main/Services/Service.tsx`)
   - Animation: `zoom-in`

4. **Review cards** (`src/Components/Main/Review/Review.tsx`)
   - Animation: `fade-up` with staggered delays

5. **Section headings**
   - Doctors: `fade-down`
   - Services: `fade-down`
   - Reviews: `fade-down`

6. **Hero section content** (`src/Components/Main/Home/Home.tsx`)
   - Animation: `fade-right` with 1000ms duration

7. **Doctors "Who We Are" section**
   - Image: `fade-right`
   - Text: `fade-left`

---

## Part 2: Unified Authentication Flow

### Changes Made

#### 1. New AuthPage Component
**File**: `src/Pages/Auth/AuthPage.tsx`

A single unified authentication page that handles both login and signup with:
- Toggle between login and signup modes
- Role selection (CLIENT/SPECIALIST) for signup
- Form validation using Zod schemas
- Error handling and loading states

**Features:**
- Users can toggle between login and signup without leaving the page
- Clear visual distinction between CLIENT and SPECIALIST roles
- Proper form validation for both modes
- Seamless navigation after successful authentication

#### 2. Updated Router
**File**: `src/router.tsx`

Both `/login` and `/register` routes now point to `AuthPage`:
```typescript
{
  path: 'login',
  element: <AuthPage />,
},
{
  path: 'register',
  element: <AuthPage />,
},
```

#### 3. Active Login Button
**File**: `src/Components/Header/NavBar.tsx`

The "Log In" button in the navigation now actively navigates to `/login`:
```tsx
<Button href="/login">Log In</Button>
```

#### 4. Updated Button Component
**File**: `src/Components/UI/Button.tsx`

The Button component now supports:
- `href` prop for navigation
- `onClick` prop for custom actions
- `className` prop for additional styling
- Uses React Router's `useNavigate()` for client-side routing

**Usage:**
```tsx
// Navigation
<Button href="/login">Log In</Button>
<Button href="/request-care">Request Care</Button>

// Custom action
<Button onClick={handleClick}>Click Me</Button>

// Combined
<Button href="/services" className="w-full">View Services</Button>
```

#### 5. Home Page CTA Buttons
**File**: `src/Components/Main/Home/Home.tsx`

Updated the hero section buttons to navigate:
- "Request Care" → `/request-care`
- "Join as a Specialist" → `/register` (shows signup with role selection)

---

## Authentication Flow

### Login Path
1. User clicks "Log In" in header or CTA
2. Redirected to `/login` (AuthPage in login mode)
3. Enters email and password
4. On submit:
   - SPECIALIST → redirects to `/specialist/dashboard`
   - ADMIN → redirects to `/admin/dashboard`
   - CLIENT → redirects to `/`

### Sign Up Path
1. User clicks "Join as a Specialist" button or "Create one here" link
2. Redirected to `/register` (AuthPage in signup mode)
3. Selects role (CLIENT or SPECIALIST)
4. Fills registration form (First Name, Last Name, Email, Password)
5. On submit:
   - SPECIALIST → redirects to `/specialist/onboarding`
   - CLIENT → redirects to `/`

---

## Adding More AOS Animations

To add AOS to new components:

1. Import the component with existing `data-aos` patterns
2. Add `data-aos="animation-type"` to the element
3. Optional: Add `data-aos-delay={milliseconds}` for staggered effects
4. The AOS hook in RootLayout will automatically handle refreshing

**Example:**
```tsx
<div className="card" data-aos="fade-up" data-aos-delay={100}>
  <h2>Card Title</h2>
  <p>Card content</p>
</div>
```

---

## Testing Checklist

- [ ] Login button in header navigates to `/login`
- [ ] Login page shows login form initially
- [ ] Can toggle to signup from login page
- [ ] Signup page shows role selection (CLIENT/SPECIALIST)
- [ ] CTA buttons on hero section navigate correctly
- [ ] Form validations work properly
- [ ] Successful login redirects based on user role
- [ ] Successful signup redirects based on user role
- [ ] AOS animations appear on scroll
- [ ] Animations work on mobile and desktop
- [ ] WhatsApp button bounces and opens chat on click

---

## CSS Classes Added

**Custom Animations in DescNums:**
- `slideInUp` - Slides up with fade effect (800ms duration)

**AOS CSS:**
- Imported via `import 'aos/dist/aos.css'` in main.tsx

---

## Environment Variables (if needed)
Ensure the following is set in `.env`:
```
VITE_API_URL=http://localhost:3000/api
```

---

## Troubleshooting

**Animations not showing?**
1. Check that AOS is initialized in `main.tsx`
2. Verify `useAOS()` is called in RootLayout
3. Ensure `data-aos` attribute is added to elements
4. Check browser console for errors

**Navigation not working?**
1. Verify Button component has `href` prop
2. Check router configuration in `router.tsx`
3. Ensure useNavigate hook is available (inside Router context)

**Form validation failing?**
1. Check Zod schema in AuthPage
2. Verify all required fields are filled
3. Check password confirmation matches

---

## Future Enhancements

1. Add more AOS animations to other pages (Services, CareRequest, etc.)
2. Implement password reset flow
3. Add OAuth integration (Google, GitHub)
4. Add Two-Factor Authentication (2FA)
5. Enhance mobile menu with AOS animations

---

## Files Modified

- `src/main.tsx` - AOS initialization
- `src/Pages/Auth/AuthPage.tsx` - **NEW** Unified auth component
- `src/router.tsx` - Updated routes
- `src/Components/UI/Button.tsx` - Added navigation support
- `src/Components/Header/NavBar.tsx` - Active login button
- `src/Components/Main/Home/Home.tsx` - CTA button routing + AOS
- `src/Components/Main/Home/DescNums.tsx` - AOS animations + counting logic
- `src/Components/Main/Doctors/Doctors.tsx` - AOS animations
- `src/Components/Main/Doctors/Doctor.tsx` - AOS animations
- `src/Components/Main/Services/Services.tsx` - AOS animations
- `src/Components/Main/Services/Service.tsx` - AOS animations
- `src/Components/Main/Review/Reviews.tsx` - AOS animations
- `src/Components/Main/Review/Review.tsx` - AOS animations
- `src/Pages/RootLayout.tsx` - useAOS hook + WhatsApp button
- `src/Hooks/useAOS.ts` - **NEW** AOS refresh hook
- `src/Components/Socials/WhatsAppButton.tsx` - **NEW** Bouncing WhatsApp button (from previous task)
