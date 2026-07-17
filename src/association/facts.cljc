(ns association.facts
  "Industry rule/history catalog for CIP (Cámara de Industrias y
  Producción de Ecuador) -- a 66th industry-association-level source
  (see cloud-itonami-assoc-9411-sau-fsc, -9411-aut-wko, -9411-irl-ibec,
  -9411-nzl-businessnz, -9411-cze-spcr, -9411-ind-cii, -9411-zaf-busa,
  -9411-bra-cni, -9411-ken-kam, -9411-can-chamber, -9411-mex-coparmex,
  -9411-ita-confindustria, -9411-nld-vnoncw, -9411-kor-kcci,
  -9411-arg-uia, -9411-bel-feb, -9411-dnk-di, -9411-swe-sn, -9411-fin-ek,
  -9411-tha-fti, -9411-chl-sofofa, -9411-col-andi, -9411-cri-uccaep for
  the first twenty-three) per ADR-2607141700 (cloud-itonami-compliance-
  fact-federation). The TWENTY-FOURTH entry aligned to ISIC 9411
  (activities of business, employers, and professional membership
  organizations). Fills Ecuador's previously-open association-axis gap
  (one of the 4-country gap list recorded at tick 158) -- Ecuador now
  has real, individually verified facts across ALL THREE axes
  (country: cloud-itonami-iso3166-ecu statute.facts; municipality:
  cloud-itonami-municipality-ecu-quito; association: this entry).

  cip.org.ec's own 'Somos CIP' page (https://www.cip.org.ec/somos-cip/)
  gives a decade-bucketed timeline (not individually dated events)
  but internally corroborates the founding year via multiple
  independent anniversary references found across the site: an
  82-year anniversary speech PDF (2018), an '87 años' news article
  (12 October 2023), and the current page's own '90 años de vida
  institucional' framing -- all consistent with a 1936 founding
  (2018-82=1936; 2023-87=1936; 2026-90=1936). Both catalog entries
  here are directly WebFetch-verified against es.wikipedia.org's own
  article, which quotes verbatim: 'En 1936, luego de una crisis
  económica originada por la debacle en la producción cacaotera' and
  identifies the organization's original name as 'Cámara de
  Industriales de la Provincia de Pichincha'; and 'En el año 2009, la
  Cámara reformó sus estatutos, dejando de ser una entidad gremial
  provincial y convirtiéndose en una institución de cobertura
  nacional' (in 2009, the Chamber reformed its bylaws, ceasing to be
  a provincial trade entity and becoming a nationally-covering
  institution). Wikidata Q20014352 exists but has NO inception-date
  property at all -- noted transparently as a genuine data gap rather
  than treated as either corroborating or contradicting evidence.

  An association not in `catalog` has NO spec-basis, full stop; never
  fabricate one.")

(def catalog
  "association-slug -> vector of association-rule entries."
  {"cip"
   [{:association-rule/id "cip.founding-1936-pichincha"
     :association-rule/title "Founded in 1936 as the Cámara de Industriales de la Provincia de Pichincha, following an economic crisis from the collapse of cacao production (es.wikipedia.org, internally corroborated by cip.org.ec's own multiple anniversary references: 82 years in 2018, 87 years in October 2023, 90 years currently)"
     :association-rule/association "cip"
     :association-rule/isic "9411"
     :association-rule/country "ECU"
     :association-rule/kind :governance-program
     :association-rule/url "https://es.wikipedia.org/wiki/C%C3%A1mara_de_Industrias_y_Producci%C3%B3n_de_Ecuador"
     :association-rule/url-provenance :wikipedia-corroborated
     :association-rule/established-date "1936"
     :association-rule/retrieved-at "2026-07-18"
     :association-rule/topic #{:governance}}
    {:association-rule/id "cip.national-coverage-reform-2009"
     :association-rule/title "In 2009, the Chamber reformed its bylaws, ceasing to be a provincial trade entity and becoming a nationally-covering institution (es.wikipedia.org)"
     :association-rule/association "cip"
     :association-rule/isic "9411"
     :association-rule/country "ECU"
     :association-rule/kind :governance-program
     :association-rule/url "https://es.wikipedia.org/wiki/C%C3%A1mara_de_Industrias_y_Producci%C3%B3n_de_Ecuador"
     :association-rule/url-provenance :wikipedia-corroborated
     :association-rule/established-date "2009"
     :association-rule/retrieved-at "2026-07-18"
     :association-rule/topic #{:governance}}]})

(defn spec-basis [association] (get catalog association))

(defn coverage
  ([] (coverage (keys catalog)))
  ([associations]
   (let [have (filter catalog associations)
         missing (remove catalog associations)]
     {:requested (count associations)
      :covered (count have)
      :covered-associations (vec (sort have))
      :missing-associations (vec (sort missing))
      :note (str "cloud-itonami-assoc-9411-ecu-cip Wave 0 (ADR-2607141700): "
                 (count (get catalog "cip")) " CIP entries seeded "
                 "with Wikipedia + cip.org.ec's own internally-consistent anniversary "
                 "references (Wikidata Q20014352 exists but has no inception-date property). "
                 "Extend `association.facts/catalog`, never fabricate an id/url.")})))

(defn by-topic [association topic]
  (filterv #(contains? (:association-rule/topic %) topic) (spec-basis association)))
