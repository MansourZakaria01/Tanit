# Layout Fix Required

## Issue
Dashboards need to account for:
1. Fixed navbar at top (64px height)
2. Fixed sidebar on left (256px width)
3. Proper spacing and background colors

## Required Changes

### All Dashboard Pages Need:
```jsx
<div className="min-h-screen bg-[#0A0A0A] flex pt-16" style={{ fontFamily: 'Inter, sans-serif' }}>
  <Sidebar links={links} role="role" />
  <div className="flex-1 p-8 ml-64">
    {/* Content */}
  </div>
</div>
```

### Key Points:
- `pt-16` = padding-top for navbar (64px)
- `ml-64` = margin-left for sidebar (256px)
- Remove duplicate top bars with user info (navbar handles this)
- Sidebar starts at `top-16` instead of `top-0`

### Files to Update:
- All candidate pages (5 files) ✅ CandidateDashboard done
- All recruiter pages (5 files) ✅ RecruiterDashboard done  
- All admin pages (3 files) ✅ AdminDashboard done
- Need to update remaining pages
