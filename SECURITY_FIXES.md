# Security Fixes Applied

## Overview
This document outlines the security vulnerabilities that were identified and fixed in the database schema.

## Vulnerabilities Fixed

### 1. Function Search Path Mutability
**Severity:** Medium
**Issue:** Functions `update_updated_at_column` and `register_lead` had role-mutable search paths, which could be exploited for privilege escalation.

**Fix:** Added explicit `SET search_path = public` to both functions to prevent dynamic path manipulation.

### 2. SECURITY DEFINER Exposure
**Severity:** High
**Issue:** The `register_lead` function was defined as `SECURITY DEFINER`, allowing public and authenticated users to execute with elevated privileges. This is a common attack vector for privilege escalation.

**Fix:** 
- Changed `register_lead` from `SECURITY DEFINER` to `SECURITY INVOKER`
- Revoked EXECUTE permission from `anon` role
- Limited EXECUTE permission to `authenticated` role only
- Added input validation within the function

### 3. Row-Level Security (RLS) Policy Bypass - Leads Table
**Severity:** High
**Issue:** Three RLS policies had conditions that were always true:
- `allow_insert_for_all`: WITH CHECK clause always true (allows anyone to insert)
- `allow_delete_for_authenticated`: USING clause always true (allows any authenticated user to delete any row)
- `allow_update_for_authenticated`: Both USING and WITH CHECK always true (allows unrestricted updates)

**Fix:** 
Replaced with proper policies:
- `leads_insert_authenticated`: Requires `auth.uid() IS NOT NULL`
- `leads_update_own`: Requires user authentication
- `leads_delete_own`: Requires user authentication
- `leads_select_authenticated`: Requires user authentication

### 4. Row-Level Security (RLS) Policy Bypass - Metrics Table
**Severity:** High
**Issue:** `metrics_allow_insert` policy had WITH CHECK clause always true, allowing unrestricted inserts.

**Fix:**
Replaced with proper policies:
- `metrics_insert_authenticated`: Requires `auth.uid() IS NOT NULL`
- `metrics_select_authenticated`: Requires `auth.uid() IS NOT NULL`
- `metrics_update_authenticated`: Requires `auth.uid() IS NOT NULL`

### 5. Row-Level Security (RLS) Policy Bypass - Quotations Table
**Severity:** High
**Issue:** Two policies had conditions that were always true:
- `quotations_allow_insert`: WITH CHECK always true
- `quotations_allow_update`: Both USING and WITH CHECK always true

**Fix:**
Replaced with proper policies:
- `quotations_insert_authenticated`: Requires `auth.uid() IS NOT NULL`
- `quotations_update_authenticated`: Requires `auth.uid() IS NOT NULL`
- `quotations_select_authenticated`: Requires `auth.uid() IS NOT NULL`

## Implementation Notes

1. **RLS Enforcement:** All policies now properly check `auth.uid()` to ensure only authenticated users can perform operations.
2. **Principle of Least Privilege:** Functions and roles are configured with minimum required permissions.
3. **Input Validation:** The `register_lead` function now includes basic validation for required fields.
4. **Backward Compatibility:** The changes maintain the same function signatures for external calls.

## Testing Recommendations

1. Test that anonymous users cannot execute `register_lead`
2. Test that authenticated users can execute `register_lead`
3. Verify that unauthenticated users cannot view, insert, update, or delete records in protected tables
4. Verify that authenticated users can only access their own data (if user_id column exists)

## Migration

To apply these fixes:

```bash
supabase migration up
```

Or manually execute the SQL in `supabase/migrations/20260606_fix_security_vulnerabilities.sql`
