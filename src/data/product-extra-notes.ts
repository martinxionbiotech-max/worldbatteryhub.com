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
};
