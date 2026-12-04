// Page-specific editorial judgements. These are deliberately short and
// page-owned; the same paragraph is not reused as a sitewide stance block.
export const editorialViews: Record<string, string> = {
  '/': 'In our view, a battery site should make the specification chain visible: which number is a fit dimension, which is a test result and which is only a commercial claim. If a page cannot separate those three, it is not ready to support a purchase decision.',
  '/lithium/': 'In our view, lithium is not a drop-in lead-acid replacement. The chemistry can be better, but only after the charging profile, BMS limits, thermal path and failure containment are specified as one system.',
  '/clusters/': 'In our view, a cluster is not a buying group. It is a way to show which technical questions share a decision, so the reader can move from a symptom to a specification without losing the trade-offs.',
  '/tools/': 'In our view, a calculator is a check on an assumption, not a substitute for one. The output is only useful when the input basis and the omitted losses are visible next to the result.',
  '/procurement/': 'The cheapest quotation is rarely the lowest-risk purchase. In our view, a buyer should pay for verified specification, traceable production and a written warranty before paying for a lower unit price.',
  '/standards/': 'A standard number is a scope, not a badge. In our view, the useful question is which edition applies, what it tests and what it deliberately leaves outside its scope.',
  '/testing/': 'A test result is only as useful as its sample and conditions. In our view, a report that does not name the sample, the method and the acceptance limit should not be used to approve a shipment.',
  '/market/': 'A market number is a definition before it is a fact. In our view, the first question is not “how big is the market?” but “what exactly is being counted, and at what stage?”',
  '/technology/': 'Mechanism explains why a rating behaves as it does, but it does not verify a product. In our view, the mechanism page should send the reader to a test method, not replace it.',
  '/compare/': 'A comparison should change one variable. In our view, a page that declares a winner without naming the trade-off has hidden the assumption that matters most.',
  '/lead-acid/cca/what-is-cca/': 'CCA is a test result, not a universal strength score. In our view, a CCA number without its standard and temperature is a marketing number, not a specification.',
  '/lead-acid/agm-vs-efb-vs-flooded/': 'The right lead-acid choice is set by duty, not by a premium label. In our view, AGM earns its price in start-stop and vibration-heavy duty; flooded remains the rational choice where those demands are absent.',
  '/lithium/lfp-vs-nmc-vs-lto/': 'For most stationary and fleet buyers, LFP is the default because cycle life and safety margin matter more than energy density. In our view, NMC should be reserved for cases where weight or cold performance is the binding constraint.',
  '/procurement/battery-quotation-comparison/': 'A quotation is not comparable until the specification, Incoterm, payment terms and warranty are on the same basis. In our view, normalizing those four fields is more valuable than negotiating the last few cents of unit price.',
  '/standards/sae-j537/': 'SAE J537 and EN 50342 both test cold cranking, but they do not produce interchangeable numbers. In our view, a buyer should compare only figures produced under the same standard and state that standard in the purchase specification.',
  '/testing/cca-testing-deep-dive/': 'The test procedure is part of the claim. In our view, a CCA figure that cannot name its temperature, duration and cut-off voltage should be treated as unverified.',
  '/lead-acid/battery-sulfation/': 'Sulfation is often described as permanent, but the useful question is whether the sulfate is still reversible. In our view, charging strategy and time in a discharged state matter more than a generic “desulfation” product claim.',
  '/lithium/12v-car-battery/': 'A 12V LFP starter is a system change, not a battery swap. In our view, it makes sense only when the charging profile, BMS limits, cold-weather use and vehicle registration requirements are all addressed together.',
  '/lead-acid/marine-battery/': 'A marine battery has to serve two different duties. In our view, the engine-start requirement and the house-load requirement should be specified separately before anyone chooses a case size.',
};
