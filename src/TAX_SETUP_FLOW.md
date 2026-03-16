# Tax Configuration Setup Flow

## Overview

The Tax Configuration Setup is part of the First-Time System Setup Wizard (Step 4 of 5). It allows users to configure tax rules, income tax slabs, GST/sales tax rates, and compliance settings based on their jurisdiction and business type.

## Flow Structure

### 1. Tax Configuration Welcome Screen (`/setup/tax-welcome`)
**File:** `/screens/setup/TaxConfigurationWelcome.tsx`

**Purpose:**
- Template selection for tax configuration
- Industry-specific tax presets
- Jurisdiction-based tax rules

**Features:**
- 6 pre-configured tax templates for Pakistan:
  1. **Pakistan - Standard (FBR 2024)** - Standard tax rates for most businesses
  2. **Pakistan - Government/Public Sector** - GP Fund, no EOBI
  3. **Pakistan - IT/Software Export** - Reduced rates (0.25% to 4%)
  4. **Pakistan - Manufacturing/Industrial** - Standard rates with EOBI
  5. **Pakistan - Retail/Trading** - Sales tax collection
  6. **Pakistan - SME/Small Business** - Simplified structure
- **Start from Scratch** option for custom configurations
- Template preview with tax slab breakdown
- Tax year 2024 rates

**Template Structure:**
Each template includes:
- Income tax slabs (from/to amounts and rates)
- Provident Fund percentage
- EOBI contribution amount
- Professional Tax amount
- GST/Sales Tax standard rate
- Auto-calculation settings

**Navigation:**
- **Continue:** Routes to `/tax/configuration?setup=true&template={templateId}`
- **Start from Scratch:** Routes to `/tax/configuration?setup=true&mode=scratch`
- **Skip:** Routes to `/setup?step=5` (next wizard step)
- **Back:** Returns to `/setup?step=3` (previous wizard step)

### 2. Tax Configuration Screen (`/tax/configuration`)
**File:** `/screens/tax/TaxConfiguration.tsx`

**Purpose:**
- Configure or customize tax slabs
- Set GST/VAT rates
- Configure other tax settings (PF, EOBI, Professional Tax)

**Setup Mode Features:**
When accessed with `?setup=true`:
- Shows setup mode banner (blue/purple gradient)
- Displays selected template name
- Provides navigation to continue setup
- Back button to template selection
- Save & Continue to next step

**Scratch Mode Features:**
When accessed with `?mode=scratch`:
- Starts with empty tax slabs array
- Shows empty state banner
- Prompts user to add first tax slab
- Full CRUD functionality available

**Template Mode Features:**
When accessed with `?template={templateId}`:
- Pre-loads tax slabs from template
- Pre-loads GST rates from template
- Pre-loads other settings from template
- All values are customizable
- Shows template name in banner

**Functionality:**

1. **Income Tax Slabs Management:**
   - Add new tax slab (from, to, rate)
   - Edit existing tax slab
   - Delete tax slab
   - Support for "Above" amount (null `to` value)
   - Display in table format

2. **GST/VAT Rates:**
   - Standard Rate (default 18%)
   - Reduced Rate (default 12%)
   - Zero Rate (0%)
   - Add custom rate

3. **Other Tax Settings:**
   - Provident Fund Rate (%)
   - EOBI Contribution (PKR)
   - Professional Tax (PKR/Month)
   - Auto-calculate tax checkbox
   - Apply annual rebate checkbox

**Navigation:**
- **Save & Continue:** Validates (requires at least 1 tax slab) → Routes to `/setup?step=5`
- **Back to Template Selection:** Returns to `/setup/tax-welcome`
- **Save Changes:** Regular save (non-setup mode)

## Data Files

### `/data/taxTemplates.ts`

**Exports:**
- `taxTemplates` - Array of 6 Pakistan tax templates
- `getTaxTemplateById(id)` - Helper to fetch template by ID
- `calculateTaxFromTemplate(templateId, annualIncome)` - Calculate tax for given income

**Types:**
```typescript
interface TaxSlab {
  from: number;
  to: number | null;
  rate: number;
}

interface TaxSettings {
  providentFund: number;
  eobi: number;
  professionalTax: number;
  gstStandard: number;
  gstReduced?: number;
  gstZero?: number;
  autoCalculate: boolean;
  applyAnnualRebate: boolean;
}

interface TaxTemplate {
  id: string;
  name: string;
  jurisdiction: string;
  description: string;
  taxYear: number;
  slabs: TaxSlab[];
  settings: TaxSettings;
}
```

## Tax Slab Examples

### Pakistan Standard 2024:
```
0 - 600,000: 0%
600,001 - 1,200,000: 5%
1,200,001 - 2,400,000: 10%
2,400,001 - 3,600,000: 15%
3,600,001 - 6,000,000: 20%
6,000,001+: 25%
```

### Pakistan IT Export (Reduced Rates):
```
0 - 600,000: 0%
600,001 - 1,200,000: 0.75%
1,200,001 - 2,400,000: 1.5%
2,400,001 - 3,600,000: 2.5%
3,600,001 - 6,000,000: 3.5%
6,000,001+: 4%
```

## URL Parameters

| Parameter | Value | Description |
|-----------|-------|-------------|
| `setup` | `true` | Enables setup mode with banner and navigation |
| `template` | `pakistan-standard`, `pakistan-government`, `pakistan-it-export`, `pakistan-manufacturing`, `pakistan-retail`, `pakistan-sme` | Pre-loads template data |
| `mode` | `scratch` | Starts with empty configuration |

## Integration with Setup Wizard

The Tax Configuration is **Step 4 of 5** in the Setup Wizard:

1. Organization Setup
2. Job & Role Configuration
3. Pay Scale Setup (Compensation)
4. **Tax Configuration** ← This step
5. Payroll Policies

**Wizard Integration:**
- `/screens/setup/SetupWizard.tsx` - Updated to route to `/setup/tax-welcome`
- Progress tracking shows current step
- Can navigate back/forward through wizard
- Skip option available (not recommended)

## User Experience Flow

### New User (First-Time Setup):
1. Completes Steps 1-3 of wizard
2. Clicks "Continue to Next Step" from Setup Wizard
3. Arrives at Tax Configuration Welcome screen
4. Reviews 6 industry templates with preview
5. Selects appropriate template (e.g., "Pakistan - IT/Software Export")
6. Clicks "Continue to Configuration"
7. Reviews pre-loaded tax slabs and settings
8. Optionally customizes values
9. Clicks "Save & Continue to Payroll Policies"
10. Proceeds to Step 5

### Advanced User (Custom Setup):
1. Arrives at Tax Configuration Welcome
2. Selects "Start from Scratch"
3. Arrives at empty Tax Configuration screen
4. Sees empty state prompt
5. Clicks "Add Your First Tax Slab"
6. Enters custom tax slab details
7. Adds more slabs as needed
8. Configures GST and other settings
9. Clicks "Save & Continue"
10. Proceeds to next step

### Existing User (Post-Setup):
- Can access `/tax/configuration` anytime (without `?setup=true`)
- Regular configuration screen without wizard UI
- Edit existing tax configuration
- No forced navigation

## Important Notes

### Tax Year Updates:
- Templates use **Tax Year 2024** rates
- Users should verify with FBR or tax consultant
- System includes warning about annual rate changes
- Easy to update slabs when new rates announced

### Compliance:
- Templates match FBR 2024 guidelines
- Different sectors have different rates (IT vs Standard)
- Government employees use GP Fund, not EOBI
- SMEs may have optional Provident Fund

### Validation:
- Setup mode requires at least 1 tax slab
- Warning shown if trying to continue without slabs
- Template ensures valid starting configuration
- Scratch mode prompts user to add slab

## Future Enhancements

Potential additions:
- Multi-country support (India, UAE, US, UK)
- Tax year selector (2023, 2024, 2025)
- Import tax slabs from file
- Compare templates side-by-side
- Tax calculation preview/simulator
- Historical tax rate tracking
- Automatic FBR rate updates
- Province-specific variations

## Related Files

- `/screens/setup/TaxConfigurationWelcome.tsx` - Template selection screen
- `/screens/tax/TaxConfiguration.tsx` - Main configuration screen
- `/screens/setup/SetupWizard.tsx` - Wizard orchestration
- `/data/taxTemplates.ts` - Template data
- `/App.tsx` - Route configuration
- `/TAX_SETUP_FLOW.md` - This documentation
