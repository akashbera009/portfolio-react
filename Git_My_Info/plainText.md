                                      CURRENT GIT STRUCTURE
══════════════════════════════════════════════════════════════════════════════

                                      [ VERCEL PROD ]
                                            │
                                            ▼
┌───────────────────────────────────────────────────────────────────────────┐
│ MAIN                                                                     │
│---------------------------------------------------------------------------│
│ Current live production                                                   │
│                                                                           │
│ - Original app structure                                                  │
│ - NO /v1 or /v2 folder separation yet                                     │
│ - Contains existing V1 system only                                        │
│ - Deployed to Vercel                                                      │
└───────────────────────────────────────────────────────────────────────────┘
                    │
                    │ branch created from main
                    ▼

┌───────────────────────────────────────────────────────────────────────────┐
│ v2/dev                                                                    │
│---------------------------------------------------------------------------│
│ Main working branch for future V2 development                             │
│                                                                           │
│ - Has design/UI changes                                                   │
│ - Still old structure                                                     │
│ - NO folder separation yet                                                │
│ - NOT merged back into main                                               │
│ - Becomes default branch for V2 operations                                │
└───────────────────────────────────────────────────────────────────────────┘
                    │
                    │ branch created from v2/dev
                    ▼

┌───────────────────────────────────────────────────────────────────────────┐
│ v2/separation-v2-urls                                                     │
│---------------------------------------------------------------------------│
│ Refactor branch                                                           │
│                                                                           │
│ Purpose:                                                                  │
│ - Introduce /v1 and /v2 separation                                        │
│ - Organize code into folder-based architecture                            │
│ - Route-based system split                                                │
│                                                                           │
│ Example structure:                                                        │
│                                                                           │
│ /v1  → old system                                                         │
│ /v2  → new system                                                         │
│                                                                           │
│ Planned action:                                                           │
│ - Merge INTO v2/dev                                                       │
│ - NOT merged into main                                                    │
└───────────────────────────────────────────────────────────────────────────┘


══════════════════════════════════════════════════════════════════════════════
                                 MERGE FLOW
══════════════════════════════════════════════════════════════════════════════

main
  │
  └───► v2/dev
            │
            └───► v2/separation-v2-urls
                          │
                          │ merge back
                          ▼
                      v2/dev


══════════════════════════════════════════════════════════════════════════════
                              IMPORTANT NOTES
══════════════════════════════════════════════════════════════════════════════

1. main
   - remains stable production branch
   - still serves current V1 app
   - deployed on Vercel

2. v2/dev
   - becomes long-term V2 development branch
   - receives:
       • design updates
       • architecture refactors
       • /v1 /v2 routing separation
       • future V2 features

3. v2/separation-v2-urls
   - temporary feature/refactor branch
   - exists only to implement route/folder separation
   - merged into v2/dev after completion

4. main does NOT yet know:
   - /v1 structure
   - /v2 structure
   - separated routing architecture

5. Future likely flow:
   main  ← eventually receives stable V2/dev work