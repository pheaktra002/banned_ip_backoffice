# Dynamic Excel Filter System

## Overview

The Excel filter system has been enhanced to support dynamic, configurable filters that can handle various input types including dates, dropdowns, text fields, and numbers. This system maintains backward compatibility with existing date-only filters while providing flexibility for more complex filtering scenarios.

## Features

- **Dynamic Filter Types**: Support for date, select (dropdown), text, and number filters
- **Configurable Options**: Easy-to-configure filter options with labels, placeholders, and default values
- **Backward Compatibility**: Existing reports without filter configurations continue to work with legacy date filters
- **Utility Functions**: Helper functions for creating common filter configurations
- **Type Safety**: Full TypeScript support with proper interfaces

## Filter Types

### 1. Date Filter
```typescript
{
  id: 'startDate',
  label: 'Start Date',
  type: 'date',
  paramName: 'startDate',
  placeholder: 'Select start date'
}
```

### 2. Select (Dropdown) Filter
```typescript
{
  id: 'campus',
  label: 'Campus',
  type: 'select',
  paramName: 'campus',
  options: [
    { value: 'All', label: 'All Campuses' },
    { value: 'Main', label: 'Main Campus' },
    { value: 'Branch', label: 'Branch Campus' }
  ],
  defaultValue: 'All',
  placeholder: 'Select campus'
}
```

### 3. Text Filter
```typescript
{
  id: 'patientId',
  label: 'Patient ID',
  type: 'text',
  paramName: 'patientId',
  placeholder: 'Enter patient ID'
}
```

### 4. Number Filter
```typescript
{
  id: 'minAmount',
  label: 'Minimum Amount',
  type: 'number',
  paramName: 'minAmount',
  placeholder: 'Enter minimum amount'
}
```

## Using Utility Functions

### Common Filters
The system provides pre-built common filters:

```typescript
import { commonFilters, optionSets } from '../utils/filter-utils';

// Usage in report configuration
filters: [
  commonFilters.startDate,
  commonFilters.endDate,
  commonFilters.campus(optionSets.campuses),
  commonFilters.patientId,
  commonFilters.minAmount,
]
```

### Creating Custom Filters
Use the `createFilter` helper function:

```typescript
import { createFilter } from '../utils/filter-utils';

const customFilter = createFilter(
  'customId',
  'Custom Label',
  'select',
  'customParam',
  {
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' }
    ],
    defaultValue: 'option1',
    placeholder: 'Select option'
  }
);
```

## Adding Filters to Reports

### Step 1: Define Filter Configuration
In `src/sections/excel/data/excel-sections.tsx`:

```typescript
{
  id: 'stock-transaction',
  name: 'Stock Transaction Detail',
  description: 'All stock data transaction information',
  endpoint: '/reports/pharmacy/get-drug-stock-transaction',
  filters: [
    commonFilters.startDate,
    commonFilters.endDate,
    commonFilters.campus(optionSets.campuses),
    {
      id: 'transactionType',
      label: 'Transaction Type',
      type: 'select',
      paramName: 'transactionType',
      options: [
        { value: 'All', label: 'All Types' },
        { value: 'IN', label: 'Stock In' },
        { value: 'OUT', label: 'Stock Out' }
      ],
      defaultValue: 'All'
    }
  ]
}
```

### Step 2: Backend Integration
The system automatically maps filter configurations to API parameters. For the above example, the following parameters will be sent:

- `startDate`: Date in YYYY-MM-DD format
- `endDate`: Date in YYYY-MM-DD format  
- `campus`: Selected campus value
- `transactionType`: Selected transaction type
- `download`: Always set to 'true'

## Backend API Requirements

Your backend endpoints should accept the following parameter format:

```java
@GetMapping("/download")
public ResponseEntity<?> generateReport(
    @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM-dd") Date startDate,
    @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM-dd") Date endDate,
    @RequestParam(required = false, defaultValue = "All") String campus,
    @RequestParam(required = false) String transactionType,
    @RequestParam(defaultValue = "false") boolean download
) {
    // Implementation
}
```

## Advanced Features

### Required Filters
Mark filters as required:

```typescript
{
  id: 'requiredField',
  label: 'Required Field',
  type: 'text',
  paramName: 'requiredField',
  required: true,
  placeholder: 'This field is required'
}
```

### Filter Validation
Use the validation utility:

```typescript
import { validateFilters } from '../utils/filter-utils';

const { isValid, missingFields } = validateFilters(filterData, report.filters);
if (!isValid) {
  console.log('Missing required fields:', missingFields);
}
```

### Default Values
Set default values for filters:

```typescript
{
  id: 'status',
  label: 'Status',
  type: 'select',
  paramName: 'status',
  options: statusOptions,
  defaultValue: 'Active', // This will be pre-selected
}
```

## Migration from Legacy System

### For Existing Reports
Reports without `filters` configuration automatically use the legacy date-only system with `startDate` and `endDate` fields.

### Adding Filters to Existing Reports
Simply add the `filters` array to your report configuration:

```typescript
// Before (legacy)
{
  id: 'existing-report',
  name: 'Existing Report',
  endpoint: '/api/report'
}

// After (with filters)
{
  id: 'existing-report',
  name: 'Existing Report',
  endpoint: '/api/report',
  filters: [
    commonFilters.startDate,
    commonFilters.endDate,
    // Add more filters as needed
  ]
}
```

## Best Practices

1. **Use Common Filters**: Leverage `commonFilters` for standard date, campus, and ID filters
2. **Consistent Naming**: Use consistent `paramName` values that match your backend parameters
3. **Default Values**: Provide sensible defaults for select filters
4. **Validation**: Use required fields sparingly and validate on the frontend
5. **Option Sets**: Use predefined `optionSets` for common dropdown options

## Example: Complete Report Configuration

```typescript
{
  id: 'comprehensive-report',
  name: 'Comprehensive Report',
  description: 'Example showing all filter types',
  endpoint: '/api/comprehensive-report',
  filters: [
    commonFilters.startDate,
    commonFilters.endDate,
    commonFilters.campus(optionSets.campuses),
    {
      id: 'status',
      label: 'Status',
      type: 'select',
      paramName: 'status',
      options: optionSets.paymentStatus,
      defaultValue: 'All'
    },
    {
      id: 'searchTerm',
      label: 'Search Term',
      type: 'text',
      paramName: 'search',
      placeholder: 'Enter search term'
    },
    {
      id: 'limit',
      label: 'Limit Results',
      type: 'number',
      paramName: 'limit',
      defaultValue: 100,
      placeholder: 'Maximum number of results'
    }
  ]
}
```

This configuration will generate a form with date pickers, dropdowns, text input, and number input, automatically handling the API parameter mapping and validation. 