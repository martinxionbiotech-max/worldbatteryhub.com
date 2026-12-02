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
