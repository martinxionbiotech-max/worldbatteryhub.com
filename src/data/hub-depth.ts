// Hub-depth blocks are kept in one place so the editorial additions do not
// accidentally overwrite the existing hub copy. They answer a decision question
// and point to the next page; they do not add new performance claims.

export const hubDepthBlocks: Record<string, string> = {
  '/': `      <h2>How to use the platform</h2>
      <p>
        The fastest route depends on the decision in front of you. A fitment question starts with the
        vehicle's group code and terminal layout, then moves to capacity and CCA; a performance question
        starts with the test standard, not the largest number on the label. A bank or backup design starts
        with the load profile and the usable depth of discharge, then checks the charger and the case.
        A purchasing decision starts with the datasheet, then the quotation, then the factory evidence.
      </p>
      <p>
        Each section is written to end at an answer: a group size, a test condition, a comparison, or a
        document to request. If a page only gives you a list of links, use the knowledge map to find the
        pillar that owns the question. If a page gives you a number, look for the standard and the
        conditions beside it before using it in a specification.
      </p>
      <h2>What this platform is not</h2>
      <p>
        World Battery Hub is not a shop, a test laboratory, a certification body, or a substitute for the
        manufacturer's IFU and the vehicle's service information. It does not certify a battery, approve a
        substitution, or guarantee that a case will fit a particular vehicle. The product pages are a
        commercial catalogue; the technical pages explain the vocabulary and the test conditions you need
        to ask about. When a decision depends on safety, legal requirements, or a vehicle manufacturer's
        procedure, verify it with the primary document.
      </p>
      <p>
        The platform also does not treat a single number as a complete specification. A CCA figure without
        its standard, an Ah figure without its rate, and a group code without its terminal layout are
        incomplete facts. The useful question is not "which battery is best?" but "which battery meets this
        fit, this load, this charging system and this test standard?" That is the question the sections are
        organized around.
      </p>

`,
  '/technology/': `      <h2>A worked way to read a specification</h2>
      <p>
        Take a 12V, 100Ah, 800 CCA battery. The voltage tells you the nominal system; the Ah figure describes
        charge at a stated rate, usually C20 for lead-acid; the CCA figure describes a cold-cranking test at
        a stated temperature and cut-off. None of those three numbers tells you whether the case will fit,
        whether the terminals match, or whether the charging system is compatible. Start with the physical
        envelope, then the test conditions, then the capacity and cranking figures.
      </p>
      <p>
        The same discipline applies to lithium. A 12V LFP pack is not a drop-in for a 12V lead-acid battery
        just because the nominal voltage matches: the BMS, charging profile, cold-weather behaviour and
        alternator interaction all change the system. A pack's Ah rating also needs its C-rate and usable
        depth-of-discharge assumptions before it can be compared with a lead-acid bank.
      </p>
      <h2>Where mechanism ends and verification begins</h2>
      <p>
        The technology pages explain why a battery behaves as it does; they do not replace a test. If a
        supplier claims a CCA, cycle life or capacity, the next step is the test standard and the report,
        not another mechanism article. Use the <a href="/testing/">testing section</a> for the method and
        the <a href="/standards/">standards section</a> for the document that defines the conditions.
      </p>
      <p>
        When two pages appear to disagree, check whether they are describing the same quantity. Internal
        resistance and conductance are inverses, but they are not interchangeable test results. Ah and Wh
        describe different things. A manufacturer's "20-hour rate" and a "5-hour rate" are not the same
        capacity. Naming the quantity correctly is often the whole technical decision.
      </p>

`,
  '/market/': `      <h2>Four labels before a number</h2>
      <p>
        Market figures become useful only when four labels are attached: what is counted (cells, modules,
        packs, systems or projects), at what stage (announced, under construction, shipped, installed or
        operating), where (country, region or trade flow), and in what unit (GWh, MWh, units, revenue or
        price per kWh). A GWh figure for announced projects is not comparable with a GWh figure for shipped
        cells, even when both are described as "storage demand".
      </p>
      <p>
        The next check is the boundary. Does the figure include behind-the-meter systems, front-of-meter
        projects, or both? Does it count replacements or only new installations? Does it include cells made
        for export? A number can be arithmetically correct and still answer a different question from the
        one you asked.
      </p>
      <h2>What the market pages can and cannot tell you</h2>
      <p>
        These pages teach the reading method and point to the sourced figures on the market sub-site. They
        do not predict prices, guarantee demand, or turn a public forecast into a purchasing commitment.
        Use a market figure to frame a question, then check the source date, the segment and the method
        behind it. If the source does not state those three things, the number is a headline, not evidence.
      </p>
      <p>
        For a buying decision, a market total is less useful than a comparison of the same specification
        across suppliers. For a strategy decision, a single year is less useful than a consistent series
        with the same boundary. Decide which question you are answering before you compare the numbers.
      </p>

`,
  '/compare/': `      <h2>The one-variable rule</h2>
      <p>
        A useful comparison changes one variable at a time. If you compare AGM with flooded, hold the group,
        capacity and duty cycle constant; otherwise the result may be describing a larger case rather than
        a different chemistry. If you compare LFP with NMC, hold the usable energy and the cycle requirement
        constant; otherwise the cheaper pack may simply be a smaller pack.
      </p>
      <p>
        Write the deciding variable at the top of the page before reading the table: total cost over the
        service life, usable energy, cold cranking, cycle life, weight, or charging time. Then ask which
        option wins on that variable and what it gives up elsewhere. A comparison that says "it depends"
        without naming what it depends on is not a decision aid.
      </p>
      <h2>What a comparison cannot settle</h2>
      <p>
        No comparison can confirm fitment, charging compatibility, warranty coverage or local availability.
        Those are vehicle-specific and supplier-specific checks. Use the comparison to shortlist, then
        verify the shortlisted product against the datasheet, the vehicle's requirements and the applicable
        standard. A lower total cost of ownership is irrelevant if the case does not fit or the charger
        cannot support the chemistry.
      </p>
      <p>
        When the comparison involves prices, use the same currency, the same quantity, the same Incoterm and
        the same warranty basis. A price per unit without those terms is not a comparison; it is a starting
        point for a quotation.
      </p>

`,
  '/clusters/': `      <h2>Using the map for a decision</h2>
      <p>
        The map is organized by question, not by content type. A buyer who needs a replacement battery
        should move from the application to the group size, then to the CCA and capacity pages, then to the
        product catalogue. An engineer who needs to understand a failure should move from the failure
        symptom to the technology page, then to the test method that can distinguish one cause from another.
        A student should start with the basics and follow the lesson order rather than jumping between
        chemistry pages.
      </p>
      <p>
        The sub-sites are part of the map, not separate destinations. The data sub-site holds reference
        tables; the testing sub-site holds test methods and standards; the market sub-site holds sourced
        figures; the manufacturer sub-site holds company profiles. Follow the link only when you need that
        specific layer, and come back to the pillar page for the explanation.
      </p>
      <h2>What the map does not replace</h2>
      <p>
        A map cannot tell you whether a particular battery is suitable for a particular vehicle, charger or
        installation. It also cannot replace a datasheet, a test report or a manufacturer's instructions.
        Use it to find the right question and the right page; use the primary document to make the final
        decision.
      </p>

`,
  '/lithium/': `      <h2>Selection order for a lithium system</h2>
      <p>
        Start with the load and the duty cycle, then choose the chemistry, then the pack voltage and BMS,
        then the charger and the enclosure. Starting with the cell chemistry is common and usually backwards:
        LFP, NMC and LTO solve different trade-offs, and the right choice depends on energy density, cycle
        life, low-temperature behaviour and safety requirements. A chemistry that wins on one axis can lose
        on the system level.
      </p>
      <p>
        For a 12V replacement, verify the alternator and charging profile, the BMS behaviour at low
        temperature, and the vehicle's battery management or registration requirements. For a stationary
        bank, verify the inverter's voltage window, the charger's profile, the depth of discharge and the
        enclosure's ventilation. For a mobile pack, verify the BMS current limit, the fuse and isolation,
        and the transport state of charge.
      </p>
      <h2>Common selection mistakes</h2>
      <p>
        The first mistake is comparing nominal Ah without comparing usable energy or test conditions. The
        second is treating a 12V lithium pack as a universal lead-acid replacement. The third is choosing a
        BMS by current rating alone without checking cell count, temperature inputs and communication. The
        fourth is sizing the pack without derating for cold, age and inverter efficiency. Each mistake
        produces a system that looks correct on paper and underperforms in service.
      </p>
      <p>
        If a supplier cannot state the cell chemistry, the BMS limits, the charging window and the test
        conditions, stop and ask for the missing data. A lower price is not a substitute for a complete
        system specification.
      </p>

`,
  '/tools/': `      <h2>Input checklist before a calculator</h2>
      <p>
        Write down the load in watts or amps, the system voltage, the usable depth of discharge, the
        inverter or converter efficiency, the ambient temperature, and the age derating you are willing to
        assume. For a lead-acid bank, use the capacity at the actual discharge rate rather than the C20
        headline when the load is heavy. For a lithium pack, use the BMS continuous current limit and the
        manufacturer's charging window, not just the nominal capacity.
      </p>
      <p>
        Then check the unit. A runtime calculator that accepts Ah and amps is answering a different question
        from one that accepts Wh and watts. A sizing calculator that includes autonomy days is not the same
        as one that only converts load to capacity. Read the assumptions beside the result before copying
        the number into a quotation.
      </p>
      <h2>When to stop trusting the result</h2>
      <p>
        Stop when the result is close to a limit: a depth of discharge near the maximum, a charger current
        near the battery's acceptance limit, a runtime near the autonomy requirement, or a temperature near
        the chemistry's charging window. A calculator gives a planning estimate; it does not certify a
        design. At the boundary, use the manufacturer's data and a measured load profile.
      </p>
      <p>
        The tools are deliberately transparent about their assumptions. If you cannot explain which input
        would change the answer, you are not ready to use the output in a purchasing decision.
      </p>

`,
  '/procurement/': `      <h2>A sourcing sequence that does not skip a gate</h2>
      <p>
        Start with the application and the physical envelope, then write a specification with the test
        standard for every rating. Send the same specification to every supplier so the quotations are
        comparable. Ask for the datasheet, the test report, the warranty terms, the MOQ and the Incoterms
        before discussing price. A supplier who cannot provide the documents is not offering a cheaper
        product; they are offering an unpriced risk.
      </p>
      <p>
        Shortlist two or three suppliers, request samples from the same production batch, and inspect the
        first article before mass production. At pre-shipment, check the labels, terminal layout, packaging
        and dangerous-goods documentation against the approved sample. At arrival, test a sample against the
        agreed standard and record the result. The sequence is deliberately boring; skipping a gate is how
        a low quotation becomes an expensive claim.
      </p>
      <h2>The evidence pack</h2>
      <p>
        Keep one folder per purchase: the approved specification, the quotation with Incoterms, the
        datasheet, the test report, the sample photos, the inspection report and the shipping documents.
        This is also the file you need when a warranty claim arises. If the supplier cannot tell you which
        document supports a claim, the claim is not verifiable.
      </p>
      <p>
        Do not use a market price, a competitor's catalogue or a social-media post as the specification.
        Those are context, not evidence. The specification and the test report are the documents that
        decide whether the battery you receive is the battery you ordered.
      </p>

`,
};

export const hubExtraBlocks: Record<string, string> = {
  '/': `      <h2>What a useful starting page looks like</h2>
      <p>
        A useful starting page names the decision, the inputs and the next action. For a replacement battery,
        that means the group code, terminal layout, CCA standard and the vehicle's charging system. For a
        bank, it means the load profile, autonomy, depth of discharge, charger and enclosure. For a purchase,
        it means the specification, quantity, Incoterm and the documents you will inspect. If a page cannot
        name those inputs, it is an introduction, not a decision tool.
      </p>
      <p>
        Use the links on this page to move from the general category to the specific check. Do not copy a
        headline figure into a quotation until the page has shown you its test condition, its source and its
        limitation. The platform is designed to make that next step obvious, not to replace the datasheet or
        the vehicle's service information.
      </p>

`,
  '/technology/': `      <h2>A worked specification example</h2>
      <p>
        Suppose a battery is described as 12V, 100Ah and 800 CCA. The voltage sets the nominal system, but it
        does not prove compatibility with a vehicle's charging profile. The Ah figure is a charge quantity at
        a stated rate — often C20 for lead-acid — and the CCA figure is a cold-cranking result at a stated
        temperature and cut-off. A 100Ah battery is not a promise of 100A for one hour: the available capacity
        changes with discharge rate, temperature and age.
      </p>
      <p>
        The next check is physical. Measure the original case, terminal type, terminal position and hold-down.
        Then check the test standard behind the CCA number. Two batteries with the same printed CCA can have
        been tested under different standards and are not directly comparable. The mechanism pages explain
        why those distinctions exist; they do not certify that a particular product will fit or perform in a
        particular application.
      </p>

`,
  '/market/': `      <h2>A worked reading exercise</h2>
      <p>
        Imagine two reports both saying "100 GWh of storage". One counts announced projects; the other counts
        installed systems. One includes cells; the other includes complete packs. One covers a calendar year;
        the other covers a fiscal year. The numbers can be identical while the underlying facts are not. Before
        comparing them, write the four labels — segment, stage, geography and unit — beside each figure.
      </p>
      <p>
        Then ask what decision the number is supposed to support. A supplier evaluating demand needs shipped
        or installed volumes by region; a buyer comparing prices needs the same product definition and the same
        delivery basis; a policy reader needs the scope of the incentive or mandate. A market total that is not
        tied to one of those questions is context, not evidence.
      </p>
      <h2>What this section does not do</h2>
      <p>
        It does not forecast prices, certify a market size or turn a public estimate into a purchase commitment.
        It teaches the definitions and sends you to the sourced figures on the market sub-site. If a source does
        not state its date, boundary and method, treat it as a headline rather than a number you can rely on.
      </p>

`,
  '/compare/': `      <h2>A worked comparison</h2>
      <p>
        Suppose two batteries have the same group size and the same nominal capacity, but one is flooded and
        one is AGM. Hold the duty cycle, charging system and service life constant before comparing price.
        If the AGM option needs a different charging voltage, the comparison is no longer just a battery price;
        it includes the charger or the vehicle's charging strategy. If the flooded option needs watering, the
        comparison includes maintenance labour.
      </p>
      <p>
        Write the decision variable first: total cost over the service life, usable energy, cold cranking,
        weight, or cycle life. Then list what each option gives up. A comparison that produces a winner without
        naming the trade-off is usually hiding an assumption.
      </p>
      <h2>When a comparison is the wrong tool</h2>
      <p>
        Do not use a comparison page to confirm fitment, charging compatibility, warranty coverage or local
        availability. Those are checks against the vehicle, the charger and the supplier's documents. Use the
        comparison to shortlist, then verify the shortlisted product against its datasheet and the applicable
        standard.
      </p>

`,
  '/clusters/': `      <h2>How to test that a page is in the right cluster</h2>
      <p>
        Open the page and ask three questions. Does it name the quantity it is explaining — capacity, CCA,
        group size, chemistry or test method? Does it link back to the pillar that owns that quantity? Does it
        end with a check the reader can perform, rather than another generic list? If the answer is no, the page
        may be a useful article but it is not yet part of a decision cluster.
      </p>
      <p>
        The map is maintained by ownership: every article belongs to one pillar, every pillar names its
        clusters, and every commercial page links back to the technical vocabulary it depends on. When a new
        page is added, it should be reachable from the relevant pillar and from this map. An orphan page is a
        navigation defect, not a content success.
      </p>
      <h2>What the map does not replace</h2>
      <p>
        It does not replace a datasheet, a test report, a vehicle's service information or a supplier's written
        quotation. Use it to find the right question and the right page; use the primary document to make the
        final decision.
      </p>

`,
  '/lithium/': `      <h2>A worked selection example</h2>
      <p>
        Suppose a small off-grid system needs 2 kWh of usable energy per day. Start with the load and the
        autonomy requirement, then account for inverter efficiency, depth of discharge and temperature derating.
        Only then choose a pack voltage and a BMS. A 12V pack, a 24V pack and a 48V pack can store the same energy
        while requiring different currents, cable sizes and chargers; the chemistry label alone does not decide
        the system.
      </p>
      <p>
        For a vehicle starter replacement, the checks are different: alternator behaviour, charging profile,
        cold-cranking current, BMS low-temperature limits and the vehicle's battery registration. A 12V LFP pack
        is not a universal drop-in for a 12V lead-acid battery. Confirm the system requirements before comparing
        the price per kWh.
      </p>

`,
  '/tools/': `      <h2>A worked runtime check</h2>
      <p>
        Suppose a 12V load draws 4A and you want 10 hours of runtime. The simple energy estimate is 40Ah, but
        that is not the bank size: you still need to account for usable depth of discharge, inverter losses if
        applicable, temperature and battery age. If you plan to use 50% of a lead-acid bank, the nameplate
        capacity is larger than 40Ah; if you use a lithium pack, check the BMS continuous-current limit and the
        low-temperature charging window.
      </p>
      <p>
        Run the calculation twice: once with the nominal inputs and once with conservative derating. If the two
        answers differ materially, the design is close to a limit and needs measured data rather than a
        calculator estimate.
      </p>

`,
  '/procurement/': `      <h2>A worked supplier comparison</h2>
      <p>
        Suppose two suppliers quote the same group size but one quotes EXW and the other DDP, one includes a
        test report and the other does not, and one offers a 12-month warranty while the other offers 18 months.
        The unit prices are not comparable until freight, duties, inspection, payment terms and warranty are
        normalized. Put the quotes into the same currency and the same Incoterm before comparing the number.
      </p>
      <p>
        Then check the evidence pack: datasheet, test standard, sample report, factory evidence and packaging
        specification. A supplier who cannot provide those documents is not necessarily unsuitable, but the
        missing evidence is a risk that must be priced. Do not let a low unit price hide an unverified claim.
      </p>
      <h2>What not to skip</h2>
      <p>
        Do not skip the sample, the pre-shipment inspection or the arrival check because the supplier has a
        certificate. A certificate covers a scope and a production system; it does not prove that the specific
        batch you received matches the approved sample. Keep the approved sample and the inspection record with
        the purchase file.
      </p>

`,
};

export const hubFinalBlocks: Record<string, string> = {
  '/': `      <p>
        The shortest route is usually the one that names the next document: a datasheet, a test report, a
        group-size chart or a quotation. Use that document to close the question, then return to the map for
        the next one.
      </p>

`,
  '/technology/': `      <p>
        If you remember one rule from this section, make it this: a rating is a result of a test, not a
        property that exists without conditions. A CCA figure belongs to a standard; an Ah figure belongs to
        a discharge rate; a cycle-life figure belongs to a depth of discharge and a temperature. Ask for those
        conditions before comparing two products or two claims.
      </p>

`,
  '/market/': `      <p>
        Before putting a market number into a business case, write the source date and the definition directly
        beside it. If the number moves when the definition changes, it is a scope-sensitive estimate rather
        than a fixed fact. That is not a reason to ignore it; it is a reason to state the scope every time you
        repeat it.
      </p>

`,
  '/compare/': `      <h2>One last check</h2>
      <p>
        After the comparison gives you a shortlist, verify three things outside the comparison: the physical
        fit, the charging compatibility and the supplier's written warranty. A comparison can tell you which
        option is likely to win on a defined variable; it cannot tell you that the option will fit the vehicle,
        charge correctly or be supported in your market. Those checks belong in the quotation, not in the
        comparison table.
      </p>

`,
  '/clusters/': `      <p>
        A map is not a reading list. Follow one path until you can state the decision, then stop and verify it
        against the primary document. Returning to the map after every page is a sign that the question is not
        yet specific enough.
      </p>

`,
  '/lithium/': `      <p>
        Before buying, write down the chemistry, the pack voltage, the BMS current limits, the charger profile
        and the operating temperature range. If one of those five fields is missing, the pack is not yet a
        complete specification, regardless of its price per kWh.
      </p>

`,
  '/tools/': `      <p>
        Record the inputs next to the output. A runtime number without its load, depth of discharge and
        temperature is not reproducible; a sizing number without its autonomy assumption is not reviewable.
      </p>

`,
  '/procurement/': `      <p>
        One last check: make sure the purchase file names the approved sample, the test standard and the
        inspection criteria. Without those three references, a warranty discussion starts from memory rather
        than evidence.
      </p>

`,
};

export const hubTinyBlocks: Record<string, string> = {
  '/technology/': `      <p>Check the standard and test condition before you use a number in a comparison.</p>

`,
  '/market/': `      <p>Keep the definition and the source date attached to every market figure you repeat.</p>

`,
  '/compare/': `      <p>Write the chosen variable, the trade-off and the fit check before you recommend a product.</p>

`,
  '/lithium/': `      <p>Check the BMS, charger and temperature limits before comparing pack prices.</p>

`,
};
