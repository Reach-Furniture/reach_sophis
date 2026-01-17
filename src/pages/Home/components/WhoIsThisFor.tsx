const WhoIsThisFor = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-primary">
          Who Is REACH Sophis For?
        </h2>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 text-center max-w-3xl mx-auto">
          REACH Sophis is ideal wherever home furnishings and décor parts are cut
          from fabric and material wastage must be tightly controlled to protect
          margins.
        </p>

        {/* Home furnishings manufacturers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Home furnishings manufacturers
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Companies producing curtains, drapes, sheers, blinds, cushion
              covers, bed linen, table linen, and throws where fabric is a major
              cost and volume is high.
            </li>
            <li>
              Units that want automated nesting to consistently get higher
              yield than manual lay planning, especially across many sizes and
              styles.
            </li>
          </ul>
        </div>

        {/* Export houses */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Export houses and private-label vendors
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Home textile exporters supplying large retailers and brands that
              demand aggressive price points and strict quality.
            </li>
            <li>
              Vendors handling large, mixed orders for multiple SKUs who need
              optimized nesting to reduce fabric purchase and leftover stock.
            </li>
          </ul>
        </div>

        {/* MSMEs */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Cluster-based MSMEs and job-workers
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Small and medium stitching units focused on curtains, cushions,
              and bedspreads that currently rely on manual layout and cutting.
            </li>
            <li>
              Common facility centres serving multiple micro-units and using
              centralized digital nesting to improve yield for all participants.
            </li>
          </ul>
        </div>

        {/* Integrated brands */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Integrated furnishing brands and project firms
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Brands executing turnkey furnishing packages for homes, offices,
              hotels, and institutions where many similar items are cut from
              common fabrics.
            </li>
            <li>
              Project execution teams who must tightly manage fabric consumption
              across phased or multi-site rollouts.
            </li>
          </ul>
        </div>

        {/* Training */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Training centres, universities, and skilling programs
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Institutes teaching home furnishings, interior textiles, and
              production management that want learners to practice industry-grade
              nesting workflows.
            </li>
            <li>
              Skill-development centres preparing youth and women for roles in
              digital home-furnishings production and BPO-style nesting services.
            </li>
          </ul>
        </div>

        {/* NGOs */}
        <div>
          <h3 className="text-xl font-bold mb-3 text-primary">
            Non-profits and social enterprises in textiles
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              NGOs working with women, artisans, and marginalized groups running
              furnishings micro-enterprises that need better material
              utilization to be viable.
            </li>
            <li>
              Social enterprises setting up distributed digital work (pattern +
              nesting services) for home-based workers in the furnishings value
              chain.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default WhoIsThisFor;
