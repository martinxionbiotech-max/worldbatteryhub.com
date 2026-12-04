// Category-level specification and buying notes. The exact model data still
// comes from products.json; these paragraphs only explain how to read that
// category's spec sheet, so the template does not repeat one generic block on
// every SKU.
export const productCategoryNotes: Record<string, { heading: string; spec: string; check: string }> = {
  jis: {
    heading: 'Reading a JIS group specification',
    spec: 'JIS group codes combine case dimensions, terminal orientation and a nominal capacity range. The first two digits describe the case family, the letter gives the height and terminal layout, and the Ah figure is a family rating, not a guarantee that every build in the range is physically identical. Measure the original tray, hold-down and terminal side before comparing CCA.',
    check: 'Check the L/R terminal side, the original group code, the hold-down points and the vehicle charging profile. Do not substitute a taller or longer case solely because the Ah rating is higher.',
  },
  din: {
    heading: 'Reading a DIN specification',
    spec: 'DIN case codes describe a footprint and terminal layout; the Ah and CCA figures describe the build inside that envelope. A DIN44 and a DIN55 can share a family look while differing in plate count, reserve capacity and cold-cranking behaviour. The EN 50342 test basis should be stated whenever a CCA figure is used for comparison.',
    check: 'Confirm the DIN code, case length, terminal position and hold-down. If the vehicle uses start-stop or regenerative charging, verify the required chemistry before accepting a flooded DIN case.',
  },
  agm: {
    heading: 'Reading an AGM specification',
    spec: 'AGM separators hold the electrolyte in a glass-mat structure, so the case can be sealed and the battery can be mounted in more orientations than a flooded cell. Capacity and CCA still depend on plate design, and the charging voltage profile must match the AGM chemistry. A higher CCA does not prove a longer cycle life.',
    check: 'Confirm that the vehicle charging system is AGM-compatible, check the case footprint and terminal layout, and verify the required registration or coding procedure before installation.',
  },
  efb: {
    heading: 'Reading an EFB specification',
    spec: 'EFB is a flooded lead-acid design with a reinforced separator and improved cycling durability for start-stop duty. It is not the same chemistry as AGM, even when the case and terminal layout look similar. The CCA and reserve figures should be read together with the vehicle’s charging strategy and the original equipment requirement.',
    check: 'Confirm that the original battery is EFB rather than AGM, check the case and terminal layout, and verify that the alternator or DC-DC charging profile supports the replacement.',
  },
  'deep-cycle': {
    heading: 'Reading a deep-cycle specification',
    spec: 'A deep-cycle rating describes how far the battery is designed to be discharged and recharged, not how many amps it can deliver for a few seconds. The Ah figure is a capacity at a stated discharge rate; the CCA figure is a separate cranking rating. Bank sizing should start from daily energy and depth of discharge, then check the case and charger.',
    check: 'Confirm the load profile, usable depth of discharge, charging voltage and ventilation. Do not use the CCA rating as a substitute for a bank energy calculation.',
  },
  marine: {
    heading: 'Reading a marine specification',
    spec: 'Marine batteries are often asked to crank an engine and supply house loads, which are different duties. A combined rating can hide the fact that the battery is optimised for one task. Case dimensions, terminal layout and vibration restraint matter as much as Ah and CCA when the battery is installed in a moving hull.',
    check: 'Separate the engine-start requirement from the house-load requirement, confirm the hold-down and terminal access, and check that the charger has a marine-appropriate profile.',
  },
  bci: {
    heading: 'Reading a BCI group specification',
    spec: 'BCI group sizes define a footprint, terminal position and hold-down geometry used in North American vehicles. The group number is the fit reference; the Ah and CCA figures describe the build. A battery from another group can have the same labelled capacity but fail the physical installation check.',
    check: 'Confirm the BCI group, terminal side, case height and hold-down. Do not use a JIS or DIN code as a direct substitute without measuring the tray.',
  },
  motorcycle: {
    heading: 'Reading a motorcycle specification',
    spec: 'Motorcycle batteries are selected by case dimensions, terminal orientation and the original YTX or manufacturer code before capacity. A small case with the wrong terminal position will not connect even if the Ah rating looks correct. Cranking current and vibration resistance matter more than reserve capacity in this category.',
    check: 'Match the original battery code, case size and terminal layout; confirm the charging system and whether the battery is supplied dry or pre-activated.',
  },
  oem: {
    heading: 'Reading an OEM programme specification',
    spec: 'An OEM programme is defined by the vehicle manufacturer’s part number, model year and validation requirements, not by a generic group size. The same physical case can carry different chemistry, terminal layout or charging requirements across programmes. A quotation should identify the exact programme variant and the source of the OE reference.',
    check: 'Confirm the OE part number, model year and registration procedure, then ask for the programme-specific datasheet and approval status. Do not treat a family name as a guaranteed fitment.',
  },
};
