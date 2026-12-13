---
title: Config
description: Documented config changes to mods in the Preem Team collection.
search:
  exclude: true
---

# CONFIG // TUNING THE RIG

> `> INITIATING SETUP SEQUENCE...`
> `> STATUS: TRACKING CHANGES`

This page documents config changes made to mods in the collection, so
everyone can see what's changed and why, rather than settings quietly
shifting between revisions with no record of it.

!!! info "What this page is"
    A running log of tuning changes made to the collection's mod configs.
    Not every change here may be live in the current revision yet, check
    the [Changelog](../changelog/index.md) for what's actually shipped.

    Every "Before" value here is taken from a genuinely untouched,
    default install, not reconstructed from memory, so this table can
    be trusted as an accurate diff, not just an approximation. Settings
    kept in Redscript Config Framework files are compared against the
    defaults each mod writes itself.

    Want to see what changed **between** PE Config Mod releases, not
    just current vs. stock? See [Version History](version_history.md).

Current as of **PE Config Mod 1.24**.

## Setting changes

??? note "AlwaysFirstEquip"
    | Setting | Before | After |
    |---|---|---|
    | `bindToHotkeyIdleBreak` | On | Off |
    | `excludeArmsCyberware` | On | Off |

??? note "AntiTheftMeasures"
    | Setting | Before | After |
    |---|---|---|
    | `breachMode` | `Minigame` | `Both` |
    | `deflateTiresEconomyCategory` | `Standard` | `Premium` |
    | `jamBrakesEconomyCategory` | `Economy` | `Standard` |
    | `malfunctionProbability` | `10` | `15` |
    | `moneyCounterhackEnabled` | On | Off |
    | `quickHacksGatedBehindSecurity` | Off | On |

??? note "ChallengingBreachMinigame"
    | Setting | Before | After |
    |---|---|---|
    | `startImmediately` | Off | On |

??? note "DamageScaling"
    NPC damage scaling preset switched from the mod's default to a
    balanced curve, damage taken from NPCs drops off at higher
    difficulty tiers instead of staying flat.

    | Setting | Before | After |
    |---|---|---|
    | `npcPreset` | `Default` | `RMK_Balanced` |
    | `npcDamageScaling` (per tier) | `1, 1, 1, 1, 1, 1, 1` | `1, 1, 0.85, 0.72, 0.6, 0.5, 0.4` |

??? note "DarkFuture"
    Need decay and nerve loss slowed down, carry weight penalty halved,
    and fast travel enabled.

    | Setting | Before | After |
    |---|---|---|
    | `energyLossRatePct` | `100%` | `70%` |
    | `hydrationLossRatePct` | `100%` | `70%` |
    | `nutritionLossRatePct` | `100%` | `70%` |
    | `nerveLossRateInCombatPct` | `100%` | `70%` |
    | `nerveLossRateWhenTracedPct` | `200%` | `150%` |
    | `humanityLossNerveLossAccumulationRate` | `65` | `50` |
    | `reducedCarryWeight` | `Full` | `Half` |
    | `fastTravelSettingV2` | `Disabled` | `Enabled` |
    | `basicNeedsAdvancedSettings` | Off | On |
    | `interfaceAdvancedSettings` | Off | On |
    | `needHUDUIAlwaysOnThreshold` | `75` | `70` |
    | `DFVehicleSleepButtonMain` | `X` | `Left Shift` |

??? note "FakeLightsNoMore"
    Two light types are disabled alongside the dashboard ad lights
    (`disableAdsLights`), which already ship disabled.

    | Setting | Before | After |
    |---|---|---|
    | `disableLightChannels` | Off | On |
    | `disablePortalLights` | Off | On |

??? note "FlashbackFixer"
    Reduces flashback intensity to 70% (down from 100%) while playing
    another character, in a scripted vehicle, as a vehicle passenger, or
    on a bike.

    | Setting | Before | After |
    |---|---|---|
    | `ReductionMultiplier_PlayingOtherCharacter` | `1` | `0.7` |
    | `ReductionMultiplier_ScriptedVehicle` | `1` | `0.7` |
    | `ReductionMultiplier_InVehicle` | `1` | `0.7` |
    | `ReductionMultiplier_InBike` | `1` | `0.7` |

??? note "GeneralShadowsFixes"
    Ray-traced shadows are enabled, the dynamic shadow instance budget is
    `Vanilla`, and player shadows are set to `DrivingAndScenes` (they were
    `Disabled` up to 1.7).

    | Setting | Before | After |
    |---|---|---|
    | `rtMode` | Off | On |
    | `dynInstBudget` | `Medium` | `Vanilla` |

??? note "InformativeHealthbar"
    Reshuffles the HUD trackers: money, gear and Dark Future needs are
    hidden, while health, stamina, RAM, level and FPS readouts are shown.

    | Setting | Before | After |
    |---|---|---|
    | `showArmor` | On | Off |
    | `showCarryWeight` | On | Off |
    | `showMoney` | On | Off |
    | `showStreetCred` | On | Off |
    | `showDFEnergy` | On | Off |
    | `showDFHydration` | On | Off |
    | `showDFNerve` | On | Off |
    | `showDFNutrition` | On | Off |
    | `showHealthTracker` | Off | On |
    | `showStamina` | Off | On |
    | `showRAMTracker` | Off | On |
    | `showLevel` | Off | On |
    | `showFPS` | Off | On |
    | `hideVanillaCounters` | Off | On |
    | `hideVanillaLevelBadge` | Off | On |
    | `clockUseAMPM` | Off | On |
    | `healthDisplay` | `Values` | `Percentage` |

??? note "Minimap Widgets"
    | Setting | Before | After |
    |---|---|---|
    | Circle compass | On | Off |
    | Text compass | On | Off |
    | Kill counter widget | On | Off |
    | FPS widget | On | Off |
    | Map pins | Off | On |

??? note "NightCityAllies"
    Two settings that didn't exist in this mod's config before now appear,
    already tuned:

    | Setting | Before | After |
    |---|---|---|
    | `mercSpawnLimit` | *(new setting)* | `6` |
    | `useDefaultRecords` | *(new setting)* | Off |

??? note "NovaOptics"
    Automatic mode is on, and the global toggles for most post-processing
    effects are off.

    | Setting | Before | After |
    |---|---|---|
    | `enable` | Off | On |
    | `autoMode` | Off | On |
    | `bloomGlobeEnabled` | On | Off |
    | `chromaticAberrationGlobeEnabled` | On | Off |
    | `colorGradingGlobeEnabled` | On | Off |
    | `exposureAdaptGlobeEnabled` | On | Off |
    | `exposureOverrideGlobeEnabled` | On | Off |
    | `lensFlareGlobeEnabled` | On | Off |
    | `vignetteGlobeEnabled` | On | Off |
    | `volFogGlobeEnabled` | On | Off |

??? note "PayToGo"
    | Setting | Before | After |
    |---|---|---|
    | `bMS_BusEnabled` | On | Off |
    | `fMS_TravelDistrictRate` | `0.075` | `0.6` |

??? note "Reinforcements Gang Vs Gang"
    | Setting | Before | After |
    |---|---|---|
    | `presetMode` | `Balanced` | `RareBigFight` |

??? note "ResponsiveVModSettings"
    | Setting | Before | After |
    |---|---|---|
    | `vehHitReactionFrequency` | `Balanced` | `MostlyResigned` |
    | `npcBumpGruntFrequency` | `Often` | `Sometimes` |

??? note "RTLightingFixes"
    Path tracing mode is enabled.

    | Setting | Before | After |
    |---|---|---|
    | `ptMode` | Off | On |

??? note "Shift"
    Driving camera/immersion mod. Several immersion features are turned
    **on**, the field of view is raised, and camera shake is retuned.

    | Setting | Before | After |
    |---|---|---|
    | `aggressiveRidingMode` | Off | On |
    | `cornerLookAheadMode` | Off | On |
    | `dynamicSteeringSensitivityMode` | Off | On |
    | `immersiveCameraEnabled` | Off | On |
    | `responsiveDrivingMode` | Off | On |
    | `speedAffectsFOV` | Off | On |
    | `speedAffectsCameraShake` | Off | On |
    | `speedObserverThrottleEnabled` | Off | On |
    | `crashShakeEnabled` | Off | On |
    | `damageShakeEnabled` | Off | On |
    | `weaponFireShakeEnabled` | Off | On |
    | `vehicleWeaponCameraShake` | Off | On |
    | `vehicleWeaponFOV` | Off | On |
    | `cameraFOV` / `baseFOV` | `50.5°` | `67.7°` |
    | `fovCarMaxIncreasePercent` | `0.25` | `0.45` |
    | `fovBikeMaxIncreasePercent` | `0.35` | `0.45` |
    | `shakePreset` | `realistic` | `vibrations` |
    | `damageShakePreset` | `default` | `subtle` |
    | `damageShakeMasterIntensity` | `1.0` | `0.5` |
    | `damageShakeMasterFrequency` | `1.0` | `1.2` |
    | `passengerFOVMode` | `none` | `global` |
    | `weaponInVehicleFOVMode` | `none` | `vehicle` |

??? note "SimpleXPMultiplier"
    XP gain reduced across the board to slow down leveling.

    | Setting | Before | After |
    |---|---|---|
    | `Level` | `1.0×` | `0.6×` |
    | `StreetCred` | `1.0×` | `0.3×` |
    | `CoolSkill` / `IntelligenceSkill` / `ReflexesSkill` / `StrengthSkill` / `TechnicalAbilitySkill` | `1.0×` | `0.6×` |

??? note "TrueFlashlight"
    The flashlight battery drains and recharges much faster.

    | Setting | Before | After |
    |---|---|---|
    | `batteryDurationNormal` | `600s` | `120s` |
    | `batteryRechargeTime` | `1200s` | `30s` |
    | `vehicleChargeMultiplier` | `10×` | `5×` |
    | `enableWeaponEfficiency` | On | Off |

??? note "VendorPreview"
    | Setting | Before | After |
    |---|---|---|
    | `enableDangerZoneChecker` | Off | On |

## New configs (no stock baseline)

These settings files ship with the config mod, but no untouched default
was captured for them, so only the shipped values are listed:

- **MuchBetterAmmo**: raised carry capacity (for example pistol `200`,
  SMG and assault rifle `300`, machine gun `400`, sniper `50`).
- **CourierJobSettings**: longer timers and fast reinforcements on.
- **MuchBetterAI**, **Christmas with the Aldecaldos** (alternate trees
  on) and **Climbable Tower Variants** (water landing variant).
- **Arasaka Daisho** and **Whisperer**: item tweak files.
- **True Night Vision**: ships on the mod's default tuning. Keybinds:
  `P` to toggle, `H` for heat-vision mode.
