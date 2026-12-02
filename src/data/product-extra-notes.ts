// Additional product-specific context for the SKUs whose pages were thinned
// when the incorrect FAQ block was removed. Keep every statement tied to the
// published specification or to a fitment check the buyer must perform.
export const productExtraNotes: Record<string, string> = {
  'battery-12v-motocycle-oem-bulk-sale-factory-direct':
    'The YTX family also changes case height and terminal orientation between sizes, so match the original battery code before choosing a replacement. A 4–12Ah range is a series range, not a guarantee that every case will fit the same compartment.',
  '80d23l-battery-equivalent-bulk-supply-powsea-battery-manufacturer':
    'For an 80D23, confirm the tray length and the terminal position first. The 80Ah label describes reserve capacity; it does not tell you whether the case is a D23 or a different JIS envelope.',
  'efb-65-equivalent-powsea-car-battery-bulk-sale':
    'EFB batteries are selected for start-stop duty, not simply for a larger Ah number. Check the original battery label, the vehicle charging strategy and the alternator’s operating voltage before substituting a conventional flooded unit.',
  '12v-marine-battery-maintenance-free-automotive-80d26':
    'A marine battery often serves two jobs: engine starting and house loads. Confirm the cranking requirement and the depth-of-discharge target separately; one case size cannot prove that both duties are covered.',
  '55b24l-55b24r-battery-oem-manufacturer':
    'The L and R suffixes describe terminal orientation, not capacity. Check the original battery’s positive-terminal side and the cable reach before ordering; a physically similar B24 case with the wrong polarity is not a fitment.',
  'din66-mf-equivalent-powsea-car-lead-acid-battery':
    'DIN66 and DIN88 are often discussed together because they share a family name, but the DIN88 case is longer. Measure the tray and hold-down rather than treating the two as interchangeable.',
  'powsea-power-6-qtpe-75-t7-12v-efb-agm-automotive-high-performance-lead-acid-battery':
    'The T7 case and the EFB/AGM chemistry are separate selection criteria. Confirm the original battery’s case code, terminal layout and charging profile before using the 75Ah label as the only match.',
  '55b24l-mf-best-equivalent':
    'The MF designation means maintenance-free construction, not a different physical group. Confirm the terminal orientation and the original CCA requirement; the 45–60Ah range contains more than one build.',
  '12v-35ah-battery-for-vehicles-customization':
    'Small-case batteries are especially sensitive to height and terminal position. Measure the original case and check the hold-down before ordering a 35Ah replacement, even when the label matches.',
  '12v-50ah-deep-cycle-battery-mf-automotive':
    'For a small deep-cycle bank, the charger profile and depth of discharge matter more than the CCA figure. Confirm the application’s daily energy use and the charger’s settings before sizing the bank.',
  '110d31l-110d31r-mf-battery-equivalent-bulk-supply-powsea':
    'The 110D31 uses the same D31 footprint as the 100D31 but asks more from the charging system. Confirm the tray, terminal orientation and alternator capacity before treating the higher Ah figure as a simple upgrade.',
  '105e41r-battery-best-equivalent-powsea-oem':
    'The DIN105 case is long and heavy, and truck installations vary in hold-down and cable reach. Confirm the original case code and the vehicle’s cold-cranking requirement before ordering this size.',
  'powsea-nissan-oem-battery-manufacturer-supply':
    'The programme can cover more than one physical battery, so a single group size is not enough to quote. Use the Nissan OE part number and model year to narrow the variant before asking for a price.',
  'toyota-oem-battery-manufacturer-supply':
    'Toyota applications can differ by market and model year even when the case looks similar. Use the VIN or model code and the original battery label to select the chemistry and terminal layout.',
  '100d31r-100d31l-mf-battery-equivalent-bulk-supply-powsea':
    'The 100D31 sits at the top of the D31 capacity range. Confirm the original battery length and terminal layout before upsizing from a 95D31; the case may fit the tray while the hold-down or cable still does not.',
  '375ln2-mf-battery-equivalent-powsea-model-customization':
    'The low-height Group 27F case is often chosen for hood clearance. Measure the original height and terminal position, not just the length, before using the 60Ah rating as a match.',
  '12v-40ah-maintenance-free-car-battery-lead-acid-oem-factory-direct':
    'The 54017 case is compact and height-sensitive. Confirm the original terminal layout and hold-down; a 40Ah label alone does not prove that the case will clear the hood or cables.',
  '12v-44ah-battery-din44':
    'DIN44 is not simply a larger DIN40; check the vehicle’s tray, terminal orientation and charging load before treating the two as interchangeable.',
  '31m-agm-best-equivalent-powsea-marine-battery-oem':
    'The 31M AGM case needs a suitable tray and charging profile. Confirm the compartment dimensions and whether the installation expects AGM voltage limits before ordering.',
  '38b19l-38b19r-mf-battery-honda':
    'The B19 case is compact but not universal across small Japanese cars. Check the original group code, terminal side and hold-down before selecting the 32–38Ah variant.',
  '38b20l-equivalent-battery':
    'B20 is taller than B19, so hood clearance and hold-down height matter. Confirm the original group and terminal layout rather than matching only the Ah range.',
  '44b19l-equivalent-powsea-battery':
    'The 44B19 keeps the B19 footprint but raises capacity. Check the alternator and electrical load before upsizing, and confirm the terminal orientation against the original battery.',
  '60038-mf-battery-equivalent-great-powsea':
    'The 60038 case is shorter than DIN66. Measure tray length and terminal position before substituting; the 60Ah rating is not a fitment specification.',
  '70-efb-equivalent-powsea-battery-oem-manufacturer':
    'EFB is a start-stop chemistry choice. Confirm the vehicle’s original battery label and charging strategy; a conventional flooded battery may not survive the same duty cycle.',
  '70d23l-mf-equivalent-powsea':
    'D23 is smaller than D26 and D31, so tray length and hold-down are the first checks. Confirm the group code before comparing the 60–70Ah range.',
  '80d26l-mf-car-lead-acid-battery-12v-nx110-5l':
    'D26 cases can differ by terminal side and market variant. Check the original battery code, terminal position and hold-down before using the 65–75Ah range as a match.',
  'agm70-equivalent-powsea-car-battery':
    'AGM70 is an AGM replacement, not a universal flooded upgrade. Confirm the vehicle’s charging voltage and battery registration requirements before installation.',
  'bateria-bosch-s4-battery-equivalent-bulk-supply-powsea-manufacturer':
    'The H4 family covers a broad capacity range, not one battery. Match the original group, CCA and terminal layout before using the 44–74Ah label.',
  'din88-mf-equivalent-powsea-car-lead-acid-battery':
    'The 352 mm DIN88 case is longer than DIN66. Check tray length and cable reach before ordering; the higher capacity does not make it a direct replacement.',
  'duralast-gold-51r-dlg-battery-equivalent-made-in-china-hi-quality-oem-battery':
    'Group 51R uses a right-hand positive terminal. Confirm the original polarity and case height before ordering; compact BCI groups are not interchangeable by capacity alone.',
  'exide-agm-battery-equivalent-bulk-supply-powsea-manufacturer':
    'The H5-class AGM family spans several capacities. Request the exact SKU, terminal layout and CCA behind the family label before treating it as a replacement.',
  'group-27-deep-cycle-battery-100ah-equivalent':
    'Group 27 deep-cycle batteries are sized by usable energy, not CCA. Confirm the charger profile and depth-of-discharge target before selecting this case.',
  'odyssey-pc680-equivalent-bulk-supply-powsea-battery-manufacturer':
    'The PC680-class case is small and often used with adapters. Confirm the original hold-down, terminal type and available space before ordering.',
  'powsea-95d31l-95d31r-automotive-battery-oem-equivalent':
    'The 95D31 covers several builds within the 80–95Ah range. Check the original CCA and terminal orientation, not only the D31 case size.',
  'powsea-oem-e92-m3-battery-manufacturer-supply-premium-agm-automotive-battery':
    'BMW fitment depends on the exact model year and battery registration. Confirm the OE part number and charging requirements before treating this AGM case as a replacement.',
};
