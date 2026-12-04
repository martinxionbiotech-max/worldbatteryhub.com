// Illustrative buying scenarios for each SKU. These are hypothetical decision
// examples, not vehicle-fitment guarantees. Every factual value comes from
// products.json; the scenario only shows how a buyer would check it.
export const productScenarios: Record<string, string> = {
  '100d31r-100d31l-mf-battery-equivalent-bulk-supply-powsea':
    'A distributor replacing a 95D31 in a large SUV could compare the 306 mm case, the terminal orientation and the required CCA before quoting the 100D31. The higher capacity is useful only if the tray, hold-down and charging system already support it.',
  '105e41r-battery-best-equivalent-powsea-oem':
    'A fleet buyer specifying a truck battery would start with the 352 mm case and the 850 A CCA, then check cable reach and hold-down before considering the 105Ah capacity. A larger case that does not fit the tray is not an upgrade.',
  '110d31l-110d31r-mf-battery-equivalent-bulk-supply-powsea':
    'A buyer moving from a 100D31 to a 110D31 would compare the same D31 footprint and terminal layout first, then confirm that the alternator and charging profile can support the extra reserve. The model code alone does not prove compatibility.',
  '12v-35ah-battery-for-vehicles-customization':
    'A small-car owner replacing a 35Ah battery would measure the original case height and terminal position before ordering. The same Ah label can appear in more than one DIN/JIS envelope, so the physical check comes first.',
  '12v-40ah-maintenance-free-car-battery-lead-acid-oem-factory-direct':
    'A workshop fitting a DIN40 54017 would check the 205 mm case length, terminal side and hold-down before comparing CCA. A 40Ah battery from another family may share the label but not the envelope.',
  '12v-44ah-battery-din44':
    'A buyer considering a DIN44 instead of a DIN40 would compare the shared 205 mm case, terminal layout and required CCA. The capacity increase is only useful if the vehicle tray and charging load support it.',
  '12v-50ah-deep-cycle-battery-mf-automotive':
    'A small backup-system designer would start with the daily load and usable depth of discharge, not the 500 A CCA. The 50Ah case is then checked against the charger profile and the space available for the bank.',
  '12v-marine-battery-maintenance-free-automotive-80d26':
    'A boat owner would separate the engine cranking requirement from the house load before choosing the 70Ah marine case. Terminal layout and vibration restraint are checked after the two duties are known.',
  '31m-agm-best-equivalent-powsea-marine-battery-oem':
    'A marine or RV buyer would compare the 330 × 173 × 240 mm case with the available tray, then confirm that the charger supports AGM voltage limits. The 1000 A CCA does not by itself prove the battery is the right house bank.',
  '375ln2-mf-battery-equivalent-powsea-model-customization':
    'A vehicle with limited hood clearance would start with the low-height 315 × 175 × 190 mm case and the terminal position. The 60Ah label comes after the physical clearance check, not before it.',
  '38b19l-38b19r-mf-battery-honda':
    'A small Honda owner would confirm the L or R terminal orientation and the original JIS group before choosing a 38B19. The 32–38Ah range is a family range, not a single physical size.',
  '38b20l-equivalent-battery':
    'A compact-car buyer comparing a 38B19 with a 38B20 would check the taller 227 mm case against the hold-down and hood clearance. The B20 label is not a universal replacement for every B19 application.',
  '44b19l-equivalent-powsea-battery':
    'A buyer upsizing from a 38B19 to a 44B19 would keep the terminal orientation and hold-down in the check, then confirm the alternator and electrical load. The B19 footprint is shared, but the rating is not.',
  '55b24l-55b24r-battery-oem-manufacturer':
    'A workshop replacing a 55B24 would identify the positive-terminal side first, then compare the 238 mm case and the original CCA. L and R are orientation labels, not interchangeable capacity codes.',
  '55b24l-mf-best-equivalent':
    'A buyer comparing a maintenance-free 55B24 with a conventional version would check the terminal layout, CCA and charging profile. The MF label describes construction, not a different physical group.',
  '60038-mf-battery-equivalent-great-powsea':
    'A buyer cross-referencing a 60038 with a DIN66 would measure the 242 mm case and compare terminal positions. The two families are close but not identical; the shorter case may not suit a DIN66 tray.',
  '70-efb-equivalent-powsea-battery-oem-manufacturer':
    'A start-stop vehicle owner would confirm that the original battery is EFB or AGM and check the charging strategy before fitting a 70 EFB. A conventional flooded battery may not survive the same restart duty.',
  '70d23l-mf-equivalent-powsea':
    'A buyer comparing a 70D23 with an 80D23 would measure the D23 tray and confirm the terminal side. The 60–70Ah range is a guide; the case code and CCA decide the actual match.',
  '80d23l-battery-equivalent-bulk-supply-powsea-battery-manufacturer':
    'A Japanese-car importer would check the 260 mm D23 case, hold-down and terminal orientation before using the 80Ah label in a quotation. The group code is the fit check; the Ah figure is the performance check.',
  '80d26l-mf-car-lead-acid-battery-12v-nx110-5l':
    'An export buyer would confirm the D26 terminal side and the vehicle market before selecting the 65–75Ah version. The same group code can be printed with different terminal layouts in different markets.',
  'agm70-equivalent-powsea-car-battery':
    'A premium-car owner replacing an AGM70 would check the vehicle charging profile and battery registration requirement before installation. A flooded 70Ah case is not a safe substitute without that check.',
  'bateria-bosch-s4-battery-equivalent-bulk-supply-powsea-manufacturer':
    'A buyer using an H4-class family reference would narrow the 44–74Ah range to the original group, CCA and terminal layout. The family name is a starting point, not a single replacement specification.',
  'din66-mf-equivalent-powsea-car-lead-acid-battery':
    'A passenger-car owner would measure the 278 mm DIN66 tray and confirm terminal position before ordering. A DIN88 is longer; the two should not be treated as interchangeable without a physical check.',
  'din88-mf-equivalent-powsea-car-lead-acid-battery':
    'A buyer replacing a DIN88 would check the 352 mm tray length, cable reach and hold-down before accepting the 85–88Ah rating. The larger case is the first constraint, not the capacity.',
  'duralast-gold-51r-dlg-battery-equivalent-made-in-china-hi-quality-oem-battery':
    'A compact-car buyer would confirm the right-hand positive terminal and the 223 mm height before matching a Group 51R. The 45–50Ah range does not replace the terminal and case checks.',
  'efb-65-equivalent-powsea-car-battery-bulk-sale':
    'A start-stop vehicle owner would confirm the original EFB chemistry and charging strategy before fitting the 65Ah case. The 700 A CCA is useful only after the vehicle system check.',
  'exide-agm-battery-equivalent-bulk-supply-powsea-manufacturer':
    'A buyer using the H5-class AGM family would ask for the exact capacity, CCA and terminal layout behind the label. A family page is not a substitute for a SKU-level quotation.',
  'group-27-deep-cycle-battery-100ah-equivalent':
    'A marine or solar buyer would size the bank by daily energy and depth of discharge, then check the Group 27 case and charger profile. The 850 A CCA is a secondary rating, not the bank-sizing number.',
  'odyssey-pc680-equivalent-bulk-supply-powsea-battery-manufacturer':
    'A powersports buyer would compare the compact 16–17Ah case, hold-down and terminal adapters with the original PC680-class installation. The small case is the reason for the product, not an afterthought.',
  'powsea-95d31l-95d31r-automotive-battery-oem-equivalent':
    'A truck or SUV buyer would check the 306 mm D31 case, terminal orientation and required CCA before choosing the 80–95Ah version. The range contains more than one build.',
  'powsea-nissan-oem-battery-manufacturer-supply':
    'A Nissan distributor would start with the OE part number, model year and original battery label, then ask for the matching programme variant. The page describes a programme, not a single guaranteed fitment.',
  'battery-12v-motocycle-oem-bulk-sale-factory-direct':
    'A motorcycle shop would match the original YTX code, case dimensions and terminal orientation before ordering from the 4–12Ah series. Selecting by Ah alone can produce a battery that does not fit the compartment.',
  'powsea-oem-e92-m3-battery-manufacturer-supply-premium-agm-automotive-battery':
    'A BMW E92 M3 owner would confirm the OE part number, battery registration requirement and terminal layout before using this AGM listing. Vehicle-specific fitment is a check, not an assumption from the title.',
  'powsea-power-6-qtpe-75-t7-12v-efb-agm-automotive-high-performance-lead-acid-battery':
    'A buyer comparing the T7 75Ah case would confirm the original EFB/AGM chemistry, terminal layout and charging profile before ordering. The physical case and the system requirement are separate checks.',
  'toyota-oem-battery-manufacturer-supply':
    'A Toyota distributor would provide the VIN or model code, year and original battery label, then ask for the matching programme variant. A group size alone does not identify the correct chemistry or terminal layout.',
};
