# ImpactSync Demo Walkthrough

## Synthetic scenario
Three education projects each allocate 500 kits to Mirpur Learning Zone, which has a requirement of 500 kits and no unmet demand. Mohakhali Community and Uttara North each require 500 kits but have no available supply.

The optimizer identifies transferable project resources and proposes redistribution to the neighboring underserved communities. Recommendations remain proposals and do not modify project records.

## Known limitations
- This is a local demonstration workspace, not a production or confidential data system.
- Sentence Transformers is optional and may fall back to transparent TF-IDF scoring.
- Map tiles require network access; coverage geometry remains available as local circles.
- Demand is modeled as resource categories, not individual beneficiary identities.
- Projected impact is an estimate and requires organization approval.
