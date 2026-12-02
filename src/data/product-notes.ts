// Per-SKU editorial notes. These are deliberately product-specific:
// they explain the fit decision around the published specification rather than
// repeating a generic "premium battery" paragraph on every product page.
// Facts come from src/data/products.json; fitment still requires confirmation.

export const productNotes: Record<string, string> = {
  '100d31r-100d31l-mf-battery-equivalent-bulk-supply-powsea':
    'The 100D31 is the high-capacity end of the D31 family. Its 306 mm case is longer than a B24, so tray length and hold-down matter more than the Ah label; check the original battery terminal orientation before substituting a 95D31.',
  '105e41r-battery-best-equivalent-powsea-oem':
    'This DIN 105Ah case is aimed at trucks and equipment where cranking duration matters. The 352 mm length and 850 A figure should be matched to the vehicle hold-down and cable layout; do not treat 105Ah as a universal upgrade.',
  '110d31l-110d31r-mf-battery-equivalent-bulk-supply-powsea':
    'The 110D31 adds capacity over the 100D31 in the same D31 footprint. Use it where the tray and charging system already support the higher reserve, not as a generic "bigger is better" swap.',
  '12v-35ah-battery-for-vehicles-customization':
    'A small-case DIN/JIS-compatible starting battery for compact vehicles. Confirm the original case height and terminal position, because 35Ah labels span more than one physical size.',
  '12v-40ah-maintenance-free-car-battery-lead-acid-oem-factory-direct':
    'DIN40 54017 is a compact 40Ah case for passenger cars. Its 205 mm length makes it a fit-first choice; the 380 A CCA rating is a starting figure, not a deep-cycle rating.',
  '12v-44ah-battery-din44':
    'DIN44 shares the 205 mm case with DIN40 but raises capacity and CCA. Check whether the vehicle battery tray uses the shorter or taller terminal layout before treating the two as interchangeable.',
  '12v-50ah-deep-cycle-battery-mf-automotive':
    'This 50Ah deep-cycle battery is for repeated discharge, not starting. The 500 A CCA is a secondary rating; use the cycle and depth-of-discharge specification, and confirm the charger profile before sizing a bank.',
  '12v-marine-battery-maintenance-free-automotive-80d26':
    'The 70Ah marine case is a sealed MF option for boats and RVs. Terminal layout and vibration restraint matter more than the label; verify the engine cranking requirement and the house-load duty separately.',
  '31m-agm-best-equivalent-powsea-marine-battery-oem':
    '31M AGM is a larger marine and RV case with AGM chemistry. Its 1000 A CCA suits heavy starting, but the 330 mm length and 240 mm height require a tray check; do not substitute a flooded 31M without confirming charging voltage.',
  '375ln2-mf-battery-equivalent-powsea-model-customization':
    'The 375LN2 is a low-height EN Group 27F case for vehicles with restricted hood clearance. Its 315 mm length and 175 mm height are the fit constraints; the 60Ah label alone does not identify the correct variant.',
  '38b19l-38b19r-mf-battery-honda':
    'The 38B19 is a compact JIS case used in small Honda and Japanese cars. L and R refer to terminal orientation, so confirm the original polarity before ordering; 32–38Ah spans more than one build.',
  '38b20l-equivalent-battery':
    '38B20L is a taller B20 case than the B19. The 197 mm length and 227 mm height are the physical limits; use the vehicle group code, not the Ah range, to choose between B19 and B20.',
  '44b19l-equivalent-powsea-battery':
    '44B19L sits between the 38B19 and 55B24 in capacity while keeping the B19 footprint. It suits compact vehicles with higher electrical load; confirm terminal orientation and hold-down because the case is not a universal upgrade.',
  '55b24l-55b24r-battery-oem-manufacturer':
    '55B24 is a common JIS compact and mid-size case. L/R terminal orientation is the first check; the 45–55Ah range means CCA and build can differ, so match the original group and cranking figure.',
  '55b24l-mf-best-equivalent':
    'This MF version of 55B24 targets maintenance-free starting duty. Its 500 A CCA and 238 mm case are the useful anchors; do not assume it is interchangeable with every 55B24 when the vehicle specifies a different terminal layout.',
  '60038-mf-battery-equivalent-great-powsea':
    '60038 is a 60Ah DIN case often cross-referenced with DIN66. The 242 mm length is shorter than a DIN66; confirm tray and terminal geometry before treating the two as a direct swap.',
  '70-efb-equivalent-powsea-battery-oem-manufacturer':
    '70 EFB is a start-stop battery, not a conventional flooded unit. Its 800 A CCA and EFB chemistry support repeated engine restarts; confirm the vehicle charging strategy and original EFB or AGM requirement.',
  '70d23l-mf-equivalent-powsea':
    '70D23 is a JIS D23 case with 60–70Ah capacity. It is physically larger than a B24 and smaller than a D31; use the tray dimensions and original group code before matching the CCA figure.',
  '80d23l-battery-equivalent-bulk-supply-powsea-battery-manufacturer':
    '80D23 is a high-capacity D23 case for Japanese mid-size and large cars. The 80Ah label sits in a 260 mm case; verify the tray, hold-down and terminal orientation because capacity alone does not define fit.',
  '80d26l-mf-car-lead-acid-battery-12v-nx110-5l':
    '80D26L is a D26 case for Asian and export-market vehicles. Its 65–75Ah range and 650 A CCA are representative values; confirm the exact group, terminal side and vehicle market before ordering.',
  'agm70-equivalent-powsea-car-battery':
    'AGM70 is a 70Ah AGM battery for start-stop and premium vehicles. It is not a drop-in for a flooded 70Ah case without checking charging voltage and battery management; confirm the original AGM requirement.',
  'bateria-bosch-s4-battery-equivalent-bulk-supply-powsea-manufacturer':
    'This H4-class family covers 44–74Ah in a 207 mm case. The family label hides several capacities; select by the vehicle original group and CCA, not by the broad 44–74Ah range.',
  'din66-mf-equivalent-powsea-car-lead-acid-battery':
    'DIN66 is a 66Ah, 278 mm case for passenger cars and SUVs. Its 720 A CCA is the starting figure to match; check terminal layout and hold-down because DIN66 and DIN88 share a family name but not a case length.',
  'din88-mf-equivalent-powsea-car-lead-acid-battery':
    'DIN88 is the longer 352 mm case in the DIN family, with 85–88Ah and 850 A CCA. It is not a drop-in for a DIN66; tray length, hold-down and cable reach must be confirmed first.',
  'duralast-gold-51r-dlg-battery-equivalent-made-in-china-hi-quality-oem-battery':
    'Group 51R is a compact BCI case with right-hand positive terminal. The 238 mm length and 223 mm height are the fit constraints; 45–50Ah is a range, so verify the original CCA and terminal position.',
  'efb-65-equivalent-powsea-car-battery-bulk-sale':
    'EFB-65 is a 65Ah start-stop battery in a 278 mm case. Its 700 A CCA and EFB chemistry suit repeated restarts; do not substitute a conventional flooded battery without checking the vehicle charging strategy.',
  'exide-agm-battery-equivalent-bulk-supply-powsea-manufacturer':
    'This AGM family spans 50–100Ah in an H5-class footprint. The label is a family, not a single SKU; match the exact capacity, CCA and terminal layout to the vehicle before ordering.',
  'group-27-deep-cycle-battery-100ah-equivalent':
    'Group 27 deep-cycle is a 100Ah case for marine, RV and solar duty. Its 850 A CCA is a secondary starting rating; size the bank by usable energy and confirm the charger profile, not just the Ah label.',
  'odyssey-pc680-equivalent-bulk-supply-powsea-battery-manufacturer':
    'The PC680-class battery is a small 16–17Ah AGM case for powersports and race applications. Its compact size and thin-plate AGM construction are the point; confirm the original hold-down and terminal adapters before substitution.',
  'powsea-95d31l-95d31r-automotive-battery-oem-equivalent':
    '95D31 is a D31 case with 80–95Ah and no single CCA value. It fits large SUVs and trucks, but the 306 mm length and terminal orientation are the first checks; do not treat the whole 80–95Ah range as one specification.',
  'powsea-nissan-oem-battery-manufacturer-supply':
    'This page is a supply programme, not a single battery. It covers Nissan applications across flooded, EFB and AGM constructions; the correct SKU depends on the vehicle OE specification, so confirm the part number and test standard before quoting. A Nissan programme is normally specified by vehicle platform and OE part number, not by a single group size, so the same page can cover several physical batteries. Request the current part number, terminal layout, and production date for each variant quoted; those details decide the actual fit. For this programme, send the Nissan part number, model year, engine, and whether the vehicle uses a conventional, EFB, or AGM battery; a quotation without those four fields is not comparable.',
  'battery-12v-motocycle-oem-bulk-sale-factory-direct':
    'The YTX-class series covers 4–12Ah motorcycle, scooter and ATV batteries. Case dimensions and terminal orientation vary within the series; match the original YTX number rather than choosing by Ah alone.',
  'powsea-oem-e92-m3-battery-manufacturer-supply-premium-agm-automotive-battery':
    'This AGM battery is listed for BMW E92 M3 applications. The vehicle-specific fitment is the claim to verify; confirm the OE part number, terminal layout and battery registration or charging requirements before ordering.',
  'powsea-power-6-qtpe-75-t7-12v-efb-agm-automotive-high-performance-lead-acid-battery':
    '6-QTPE-75 is a 75Ah EFB/AGM case for high-performance start-stop applications. Its 315 mm length and 175 mm height are the physical constraints; confirm the original chemistry and charging profile before substitution.',
  'toyota-oem-battery-manufacturer-supply':
    'This is a Toyota applications supply programme, not one SKU. Flooded, EFB and AGM variants are selected by OE specification; confirm the part number, terminal layout and test standard before treating it as a replacement. Toyota programmes vary by model year and market, and the same physical group can use different chemistry or terminal layouts, so use the OE part number and vehicle identification. The programme page is a starting point for an RFQ, not a guarantee that one battery fits every Toyota application. For a Toyota RFQ, send the VIN or model code, year, engine, and original battery label; a group size alone does not identify the correct chemistry or terminal layout.',
};
