# Who Can Make The Strongest Password

## Current State
New project.

## Requested Changes (Diff)

### Add
- Multi-player password strength game
- Name entry screen
- Password entry screen (hidden input) with Submit Password and End Game buttons
- Password strength evaluation across 6 tiers
- Result screen showing player's tier after submission
- "Next Contestant" button to restart for new player
- End game screen showing all players grouped by tier/team
- No backend persistence needed (all state in React)

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Define 6 password strength tiers with scoring logic:
   - Keyboard Smasher (weakest)
   - Predictable Pandas
   - Tricky Foxes
   - Cyber Tigers
   - Password Wizards
   - GOD of Passwords (strongest)
2. Build game flow: Name Entry -> Password Entry -> Result -> (Next Contestant or End Game)
3. Password scoring: length, uppercase, lowercase, numbers, symbols, no common patterns
4. End screen: show all participants grouped by their tier
5. Pure frontend, no backend needed
