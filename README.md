# Culligan Water Softener Card

ISA-101 compliant Lovelace card for Culligan water softeners in Home Assistant.

![ISA-101 Styling](https://img.shields.io/badge/ISA--101-Compliant-blue)

## Features

- **ISA-101 Color Standards** - Industrial HMI color scheme (Gray/Blue/Amber/Red)
- **Salt Level Display** - Primary gauge with percentage and capacity
- **Real-time Flow** - Animated indicator when water is flowing
- **Status Indicators** - Days until regen, usage today, soft water remaining
- **Click for History** - Click any value or bar to view entity history
- **Control Buttons** - Regenerate Now, Regenerate Next, Sync Time
- **Battery & Firmware** - Footer status display

## ISA-101 Color Scheme

| Status | Color | Hex | Usage |
|--------|-------|-----|-------|
| Normal | Gray | `#808080` | Standard operation |
| Abnormal | Blue | `#0088cc` | Unusual but acceptable (regenerating, flowing) |
| Warning | Amber | `#cc8800` | Requires attention (low salt warning) |
| Alarm | Red | `#cc0000` | Immediate action (critically low salt) |

## Installation

### HACS (Recommended)

1. Open HACS → Frontend
2. Click the three dots menu → Custom repositories
3. Add: `https://github.com/jtubb/esphome-culligan-water-softener`
4. Category: Lovelace
5. Install "Culligan Water Softener Card"

### Manual

1. Copy `culligan-water-softener-card.js` to `/config/www/`
2. Add resource in Settings → Dashboards → Resources:
   - URL: `/local/culligan-water-softener-card.js`
   - Type: JavaScript Module

## Configuration

### Minimal

```yaml
type: custom:culligan-water-softener-card
entity_prefix: water_softener
```

### Full Options

```yaml
type: custom:culligan-water-softener-card
entity_prefix: water_softener
title: Water Softener
salt_warning: 30
salt_alarm: 15
capacity_warning: 25
capacity_alarm: 10
show_controls: true
```

| Option | Default | Description |
|--------|---------|-------------|
| `entity_prefix` | *required* | Prefix for all entities (e.g., `water_softener` for `sensor.water_softener_salt_level`) |
| `title` | Water Softener | Card title |
| `salt_warning` | 30 | Salt level warning threshold (%) |
| `salt_alarm` | 15 | Salt level alarm threshold (%) |
| `capacity_warning` | 25 | Soft water remaining warning threshold (gal) |
| `capacity_alarm` | 10 | Soft water remaining alarm threshold (gal) |
| `show_controls` | true | Show control buttons |

## Entity Naming

The card expects entities with the following naming pattern:

```
sensor.{entity_prefix}_{sensor_name}
binary_sensor.{entity_prefix}_{binary_name}
button.{entity_prefix}_{button_name}
```

**Note**: The `entity_prefix` should match the prefix used in your ESPHome friendly names. For example, if your ESPHome config uses `friendly_name: "Water Softener"`, your `entity_prefix` should be `water_softener`.

### Required Sensors

| Entity Suffix | ESPHome Sensor | Description |
|--------------|----------------|-------------|
| `salt_level` | `brine_level` | Salt remaining (lbs) |
| `salt_level_percent` | `brine_salt_percent` | Salt level percentage |
| `brine_tank_capacity` | `brine_tank_capacity` | Tank capacity (lbs) |
| `current_flow` | `current_flow` | Current flow rate (GPM) |
| `soft_water_remaining` | `soft_water_remaining` | Gallons until regeneration |
| `water_usage_today` | `water_usage_today` | Daily water usage (gal) |
| `days_until_regeneration` | `days_until_regen` | Days until next regen |
| `water_hardness` | `water_hardness` | Water hardness (GPG) |
| `total_regenerations` | `total_regenerations` | Lifetime regen count |
| `battery` | `battery_level` | Battery level (%) |
| `regeneration_time` | `regeneration_time` | Scheduled regen time |
| `firmware_version` | `firmware_version` | Device firmware |
| `device_time` | `device_time` | Device clock |

### Optional Binary Sensors

| Entity Suffix | ESPHome Sensor | Description |
|--------------|----------------|-------------|
| `regenerating` | `regeneration_active` | Currently regenerating |
| `bypass_active` | `bypass_active` | Bypass mode active |

### Control Buttons

| Entity Suffix | ESPHome Button | Action |
|--------------|----------------|--------|
| `regenerate_now` | `regenerate_now` | Start immediate regeneration |
| `regenerate_next` | `regenerate_next` | Schedule next regeneration |
| `sync_time` | `sync_time` | Sync device clock |

## Screenshots

*(Add screenshots here)*

## License

Apache 2.0
