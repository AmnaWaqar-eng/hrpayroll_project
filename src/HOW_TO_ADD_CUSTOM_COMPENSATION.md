# How to Add Custom Compensation Structures

## Complete Visual Guide for Users

---

## 📋 Table of Contents
1. [Quick Overview](#quick-overview)
2. [Method 1: Start from Scratch](#method-1-start-from-scratch)
3. [Method 2: Template + Custom Addition](#method-2-template--custom-addition)
4. [Understanding the Modal Form](#understanding-the-modal-form)
5. [Field-by-Field Guide](#field-by-field-guide)
6. [Real-World Examples](#real-world-examples)
7. [Tips & Best Practices](#tips--best-practices)

---

## Quick Overview

### What is a Compensation Structure?
A compensation structure is a complete salary package definition for a specific designation that includes:
- Base Salary
- Allowances (House, Transport, Medical)
- Bonuses and Performance Incentives
- Leave Entitlements
- Overtime Policies

### Why Create Them?
✅ **Auto-Fill**: When adding employees, salary fields automatically populate  
✅ **Consistency**: All employees with same designation get same package  
✅ **Efficiency**: Save 5-10 minutes per employee onboarding  
✅ **Compliance**: Ensure adherence to pay scales  

---

## Method 1: Start from Scratch

### **Step-by-Step Flow**

```
┌─────────────────────────────────────────────────────────────┐
│ STEP 1: Navigate to Compensation Setup Welcome              │
│ Route: /setup/compensation-welcome                          │
│                                                              │
│ [🏛️ Government] [💻 IT Company] [🏭 Manufacturing]          │
│ [🏪 Retail] [💼 Services] [🏢 SME]                           │
│                                                              │
│ Select: ⚡ Start from Scratch                                │
│ Click: [Continue to Configuration →]                        │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 2: Compensation Structure Screen (Empty State)         │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🔵 Setup Mode Banner:                                   │ │
│ │ "You're starting from scratch. Click '+ Add Structure'  │ │
│ │  to create your first compensation package."            │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                              │
│ [+ Add Structure] ← Click this button                        │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │         💰 No Compensation Structures Found             │ │
│ │                                                          │ │
│ │  Get started by creating your first compensation        │ │
│ │  structure. Define salary packages, allowances,         │ │
│ │  and benefits for different designations.               │ │
│ │                                                          │ │
│ │         [+ Add Your First Structure]                    │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 3: Add Compensation Structure Modal Opens              │
│                                                              │
│ ┌───────────────────────────────────────────────────────┐   │
│ │ Add Compensation Structure                     [×]    │   │
│ │ ─────────────────────────────────────────────────────│   │
│ │                                                       │   │
│ │ Designation *         | Pay Grade *                  │   │
│ │ [Senior Developer   ] | [Senior            ▼]        │   │
│ │                                                       │   │
│ │ Department *          | Base Salary (PKR) *          │   │
│ │ [Engineering       ▼] | [150000              ]       │   │
│ │                                                       │   │
│ │ ── Allowances ──────────────────────────────────────│   │
│ │ House (PKR)  | Transport (PKR) | Medical (PKR)      │   │
│ │ [30000     ] | [8000         ] | [2000        ]      │   │
│ │                                                       │   │
│ │ ── Bonus & Benefits ────────────────────────────────│   │
│ │ Bonus %              | Leave Days                    │   │
│ │ [12                ] | [24                 ]         │   │
│ │                                                       │   │
│ │ ☑ Performance Bonus Eligible                         │   │
│ │ ☑ Overtime Eligible                                  │   │
│ │   Overtime Rate: [1.5  ] (1.5x hourly pay)           │   │
│ │                                                       │   │
│ │ Effective Date *     | Status *                      │   │
│ │ [2026-02-01       ]  | [Active         ▼]           │   │
│ │                                                       │   │
│ │                        [Cancel] [Create Structure]   │   │
│ └───────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 4: Success! Structure Appears in Table                 │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Designation    │ Dept │ Base │ Allowances │ Actions    │ │
│ ├─────────────────────────────────────────────────────────┤ │
│ │ Senior Developer| Eng  │ 150K │ 40K        │ ✏️  🗑️     │ │
│ │ (Senior)       │      │      │            │            │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                              │
│ Click [+ Add Structure] again to add more roles             │
└─────────────────────────────────────────────────────────────┘
```

---

## Method 2: Template + Custom Addition

### **Step-by-Step Flow**

```
┌─────────────────────────────────────────────────────────────┐
│ STEP 1: Navigate to Compensation Setup Welcome              │
│                                                              │
│ Select: 💻 IT / Software Company                             │
│ Click: [Preview] to see included roles                       │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Included Roles:                                         │ │
│ │ • CTO                    PKR 600,000 (500K + 100K)      │ │
│ │ • Engineering Manager    PKR 310,000 (250K + 60K)       │ │
│ │ • Senior Developer       PKR 190,000 (150K + 40K)       │ │
│ │ • Software Engineer      PKR 115,000 (90K + 25K)        │ │
│ │ • Junior Developer       PKR 65,000 (50K + 15K)         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                              │
│ Click: [Continue to Configuration →]                        │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 2: Compensation Screen (5 Structures Pre-Loaded)       │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🔵 Setup Mode: You have 5 structure(s) loaded.          │ │
│ │ You can edit them, add more, or delete unwanted ones.   │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Designation          │ Dept │ Base │ Actions            │ │
│ ├─────────────────────────────────────────────────────────┤ │
│ │ CTO                  │ Eng  │ 500K │ ✏️  🗑️             │ │
│ │ Engineering Manager  │ Eng  │ 250K │ ✏️  🗑️             │ │
│ │ Senior Developer     │ Eng  │ 150K │ ✏️  🗑️             │ │
│ │ Software Engineer    │ Eng  │ 90K  │ ✏️  🗑️             │ │
│ │ Junior Developer     │ Eng  │ 50K  │ ✏️  🗑️             │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                              │
│ "Wait, I also need a DevOps Engineer role!"                 │
│ Click: [+ Add Structure]                                     │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 3: Add DevOps Engineer (Custom Role)                   │
│                                                              │
│ Designation: "DevOps Engineer"                               │
│ Pay Grade: "Senior"                                          │
│ Base Salary: 140,000                                         │
│ House: 28,000 | Transport: 7,000 | Medical: 2,000            │
│ Bonus: 12% | Leaves: 24 days                                 │
│ ☑ Performance Bonus | ☑ Overtime (1.5x)                      │
│                                                              │
│ Click: [Create Structure]                                    │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 4: Now You Have 6 Structures (5 Template + 1 Custom)   │
│                                                              │
│ ✅ CTO (from template)                                       │
│ ✅ Engineering Manager (from template)                       │
│ ✅ Senior Developer (from template)                          │
│ ✅ Software Engineer (from template)                         │
│ ✅ Junior Developer (from template)                          │
│ ✅ DevOps Engineer (custom - just added)                     │
└─────────────────────────────────────────────────────────────┘
```

---

## Understanding the Modal Form

### **Form Sections**

```
┌──────────────────────────────────────────────────────────┐
│ Add Compensation Structure                               │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ ┌────────────────────────────────────────────────────┐  │
│ │ 1️⃣ BASIC INFORMATION                                │  │
│ │ • Designation (text input)                         │  │
│ │ • Pay Grade (dropdown)                             │  │
│ │ • Department (dropdown)                            │  │
│ │ • Base Salary (number input)                       │  │
│ └────────��───────────────────────────────────────────┘  │
│                                                          │
│ ┌────────────────────────────────────────────────────┐  │
│ │ 2️⃣ ALLOWANCES                                       │  │
│ │ • House Allowance (PKR)                            │  │
│ │ • Transport Allowance (PKR)                        │  │
│ │ • Medical Allowance (PKR)                          │  │
│ └────────────────────────────────────────────────────┘  │
│                                                          │
│ ┌────────────────────────────────────────────────────┐  │
│ │ 3️⃣ BONUS & BENEFITS                                 │  │
│ │ • Bonus Percentage (%)                             │  │
│ │ • Leave Entitlement (days)                         │  │
│ │ • ☑ Performance Bonus Eligible                     │  │
│ │ • ☑ Overtime Eligible                              │  │
│ │   → Overtime Rate Multiplier (if checked)          │  │
│ └────────────────────────────────────────────────────┘  │
│                                                          │
│ ┌────────────────────────────────────────────────────┐  │
│ │ 4️⃣ STATUS & DATES                                   │  │
│ │ • Effective Date (when structure becomes active)   │  │
│ │ • Status (Active / Inactive)                       │  │
│ └────────────────────────────────────────────────────┘  │
│                                                          │
│                            [Cancel] [Create Structure]   │
└──────────────────────────────────────────────────────────┘
```

---

## Field-by-Field Guide

### **1. Basic Information**

#### **Designation***
- **What**: Job title or role name
- **Examples**: 
  - "Senior Software Engineer"
  - "Accountant"
  - "Store Manager"
  - "Production Supervisor"
- **Tips**: 
  - Use clear, standardized titles
  - Match titles from Step 2 (Job Role Configuration)
  - Avoid abbreviations unless organization-wide

#### **Pay Grade***
- **What**: Salary band category from Step 2
- **Options**: Executive, Senior Management, Senior, Mid-Level, Junior, Entry-Level
- **Purpose**: Ensures salary stays within defined range
- **Example**: If "Senior" grade is 100K-200K, base salary must be within this range

#### **Department***
- **What**: Which department this role belongs to
- **Options**: Management, Engineering, Sales, Marketing, HR, Finance
- **Tips**: Match departments created in Step 2

#### **Base Salary (PKR)***
- **What**: Monthly base salary before any additions
- **Format**: Numbers only (e.g., 150000, not "150K" or "PKR 150,000")
- **Validation**: Must be within Pay Grade range
- **Example**: 150000 (will display as "PKR 150,000" in table)

---

### **2. Allowances**

#### **House Allowance (PKR)**
- **What**: Monthly housing/rent allowance
- **Typical Range**: 15-30% of base salary
- **Examples**:
  - Base 150K → House 30K (20%)
  - Base 50K → House 10K (20%)
  - BPS-17 → 25K (fixed by government)

#### **Transport Allowance (PKR)**
- **What**: Monthly commute/fuel allowance
- **Typical Range**: 5-10% of base salary
- **Examples**:
  - Base 150K → Transport 8K
  - Base 50K → Transport 4K
  - Retail jobs → 2K (usually lower)

#### **Medical Allowance (PKR)**
- **What**: Monthly health/medical insurance allowance
- **Typical Range**: 1-3% of base salary
- **Examples**:
  - Base 150K → Medical 2K
  - Base 50K → Medical 1K
  - Executive → 5K (higher coverage)

**💡 Pro Tip**: Total allowances typically = 30-40% of base salary

---

### **3. Bonus & Benefits**

#### **Bonus Percentage (%)**
- **What**: Annual or performance bonus as % of salary
- **Range**: 0-100%
- **Industry Standards**:
  - Government: 0% (no bonuses)
  - IT Companies: 10-20%
  - Sales Roles: 15-30%
  - Manufacturing: 5-10%
  - Executive: 20-50%

#### **Leave Entitlement (Days)**
- **What**: Annual paid leave days
- **Typical Range**: 15-30 days
- **Standards**:
  - Entry-Level: 15-18 days
  - Mid-Level: 20-22 days
  - Senior: 24-26 days
  - Executive: 28-30 days
  - Government BPS: 25-30 days

#### **☑ Performance Bonus Eligible**
- **What**: Can this designation receive performance-based bonuses?
- **Check if**: Merit-based role (professionals, managers, sales)
- **Uncheck if**: Fixed-wage role (junior staff, government)

#### **☑ Overtime Eligible**
- **What**: Can this designation claim overtime pay?
- **Check if**: Hourly workers, developers, production staff
- **Uncheck if**: Management, executive roles

#### **Overtime Rate Multiplier**
- **What**: How much extra pay for overtime hours
- **Common Values**:
  - 1.5 = 1.5x normal hourly pay (IT, retail)
  - 2.0 = 2x normal hourly pay (manufacturing, night shifts)
  - 2.5 = 2.5x for holidays/weekends
- **Example**: If hourly pay is 1000, overtime = 1500 (at 1.5x)

---

### **4. Status & Dates**

#### **Effective Date***
- **What**: When this salary structure becomes active
- **Format**: YYYY-MM-DD (e.g., 2026-02-01)
- **Use Cases**:
  - New company: Today's date
  - Salary revision: Future date when increase takes effect
  - Historical: Past date for record-keeping

#### **Status***
- **Active**: This structure is currently in use (appears in employee dropdowns)
- **Inactive**: Archived/historical structure (doesn't appear in dropdowns)
- **When to Inactivate**: Old salary structures after revision

---

## Real-World Examples

### **Example 1: IT Company - Senior Developer**

```
Designation: Senior Software Engineer
Pay Grade: Senior (100K-200K range)
Department: Engineering
Base Salary: 150,000

Allowances:
• House: 30,000 (20% of base)
• Transport: 8,000 (5% of base)
• Medical: 2,000 (1% of base)

Bonus & Benefits:
• Bonus %: 12%
• Leave Days: 24
• ☑ Performance Bonus Eligible
• ☑ Overtime Eligible
  Overtime Rate: 1.5

Effective Date: 2026-01-01
Status: Active

📊 Total Package: 190,000/month
   (150K base + 40K allowances)
   + 12% annual bonus = 22,800/month average
   = 212,800/month total
```

---

### **Example 2: Government Office - BPS-17**

```
Designation: BPS-17 Officer
Pay Grade: BPS-17 (95K-120K range)
Department: Administration
Base Salary: 95,000

Allowances:
• House: 25,000 (fixed by govt)
• Transport: 8,000 (fixed by govt)
• Medical: 2,000 (fixed by govt)

Bonus & Benefits:
• Bonus %: 0% (govt doesn't give bonuses)
• Leave Days: 28
• ☐ Performance Bonus Eligible (unchecked)
• ☐ Overtime Eligible (unchecked)

Effective Date: 2026-07-01 (fiscal year start)
Status: Active

📊 Total Package: 130,000/month
   (95K base + 35K allowances)
```

---

### **Example 3: Retail - Cashier**

```
Designation: Cashier
Pay Grade: Staff (30K-55K range)
Department: Sales
Base Salary: 35,000

Allowances:
• House: 6,000
• Transport: 1,500
• Medical: 500

Bonus & Benefits:
• Bonus %: 5% (sales-based)
• Leave Days: 18
• ☑ Performance Bonus Eligible
• ☑ Overtime Eligible
  Overtime Rate: 1.5 (for weekend shifts)

Effective Date: 2026-02-01
Status: Active

📊 Total Package: 43,000/month
   (35K base + 8K allowances)
   + 5% bonus on good months
```

---

### **Example 4: Manufacturing - Machine Operator**

```
Designation: Machine Operator
Pay Grade: Semi-Skilled (40K-70K range)
Department: Production
Base Salary: 45,000

Allowances:
• House: 8,000
• Transport: 3,000
• Medical: 1,000

Bonus & Benefits:
• Bonus %: 5% (production targets)
• Leave Days: 18
• ☑ Performance Bonus Eligible
• ☑ Overtime Eligible
  Overtime Rate: 2.0 (factory shifts)

Effective Date: 2026-01-01
Status: Active

📊 Total Package: 57,000/month
   (45K base + 12K allowances)
   + frequent overtime (2x rate)
```

---

## Tips & Best Practices

### ✅ **DO's**

1. **Use Consistent Naming**
   - ✅ "Senior Developer" across all structures
   - ❌ "Sr. Dev", "Senior Developer", "Sr Developer" (confusing)

2. **Calculate Allowances as Percentages**
   - Easier to scale up/down
   - Example: House = 20% base, Transport = 5% base

3. **Set Realistic Bonus Percentages**
   - IT: 10-15%
   - Sales: 15-25%
   - Manufacturing: 5-10%
   - Government: 0%

4. **Match Pay Grade Ranges**
   - If "Senior" = 100K-200K, ensure base salary is within this

5. **Use Effective Dates for History**
   - Track salary revisions over time
   - Useful for payroll audits

6. **Start with Active Status**
   - Only use Inactive for old/archived structures

---

### ❌ **DON'Ts**

1. **Don't Enter Text in Number Fields**
   - ❌ "150K" or "PKR 150,000"
   - ✅ 150000

2. **Don't Skip Required Fields**
   - Fields marked with * must be filled

3. **Don't Set Unrealistic Overtime Rates**
   - ❌ 5.0x (too high, labor law issues)
   - ✅ 1.5x or 2.0x (standard)

4. **Don't Mix Government & Private Structures**
   - Government: Fixed allowances, no bonuses
   - Private: Flexible allowances, performance bonuses

5. **Don't Create Duplicate Structures**
   - ❌ Two "Senior Developer" entries
   - ✅ One structure per unique designation

---

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Open Add Modal | Click "+ Add Structure" button |
| Save Structure | Enter key (when in form) |
| Cancel | Escape key |
| Tab through fields | Tab key |
| Navigate table | Arrow keys |

---

## Troubleshooting

### **Issue**: "My structure isn't appearing in table"
**Solution**: 
- Check if you clicked "Create Structure" (not just filled form)
- Ensure Status is "Active"
- Try refreshing the page

### **Issue**: "Can't save - validation error"
**Solution**:
- Check all fields marked with * are filled
- Base salary must be a number (not text)
- Effective date must be in YYYY-MM-DD format

### **Issue**: "Overtime Rate field is grayed out"
**Solution**:
- Check the "Overtime Eligible" checkbox first
- Field only appears when overtime is enabled

### **Issue**: "Don't see my department/pay grade in dropdown"
**Solution**:
- Go back to Step 2: Job & Role Configuration
- Add missing departments/pay grades first
- Then return to compensation setup

---

## Summary

### **Quick Checklist**

Before creating a compensation structure, ensure you have:

- [ ] ✅ Completed Step 2 (Departments, Designations, Pay Grades configured)
- [ ] ✅ Decided on base salary amount
- [ ] ✅ Calculated allowances (House, Transport, Medical)
- [ ] ✅ Determined bonus percentage
- [ ] ✅ Set leave entitlement days
- [ ] ✅ Decided if overtime eligible
- [ ] ✅ Set effective date
- [ ] ✅ Marked as Active

### **Time Estimate**

- **First structure**: 3-5 minutes (learning the form)
- **Subsequent structures**: 1-2 minutes each
- **With template**: 30 seconds per structure (just edits)

---

**Need Help?** 
- Review the examples above
- Check field-by-field guide for specific questions
- Refer to industry templates for standard values

**Ready to Start?**
Click "+ Add Structure" and begin configuring your compensation packages! 🚀
