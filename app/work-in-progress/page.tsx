export const metadata = {
  title: 'Work in progress — PaCE',
  description: 'Manuscripts in preparation from the PaCE Conflict Research Lab.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
}

const groups: { name: string; items: { title: string; note: string }[] }[] = [
  {
        "name": "Patterns",
    "items": [
      {
        "title": "Matrix-profile motifs in war fatalities",
        "note": "with PRIO and Ohio State"
      },
      {
        "title": "The Onset Finder",
        "note": "shape-based detection of conflict onsets"
      },
      {
        "title": "Scale-dependent temporal clustering in armed conflict",
        "note": "Hawkes-process analysis"
      },
      {
        "title": "From protests to fatalities",
        "note": "dangerous protest sequences before civil conflict"
      },
      {
        "title": "Patterns of contention",
        "note": "protest sequences and escalation"
      },
      {
        "title": "Tactical shifts in conflict",
        "note": "from battle losses to civilian targeting"
      },
      {
        "title": "Interpretable news patterns before conflict",
        "note": "embedding news coverage"
      }
    ]
  },
  {
        "name": "Prediction",
    "items": [
      {
        "title": "The geometry of conflict",
        "note": "3D spatio-temporal forecasting"
      },
      {
        "title": "Peacekeeping and the spatial dynamics of conflict",
        "note": "with Corinne Bara"
      },
      {
        "title": "Spatial contagion in armed conflict onsets",
        "note": ""
      },
      {
        "title": "Modeling violence like disease",
        "note": "latent-state models of armed conflict"
      },
      {
        "title": "Forecasting migration flows to Europe",
        "note": ""
      },
      {
        "title": "ConflictAgent",
        "note": "a benchmark for LLM agents on conflict data"
      },
      {
        "title": "Forecasting War",
        "note": "NeurIPS workshop proposal"
      },
      {
        "title": "Time-varying relationships in social science",
        "note": "functional data regression"
      }
    ]
  },
  {
        "name": "Causal inference",
    "items": [
      {
        "title": "A difference-in-differences estimator for dynamic treatment effects",
        "note": "panel data, with Yohan Park"
      },
      {
        "title": "Time series as structured treatment",
        "note": "estimating the effect of a whole trajectory"
      },
      {
        "title": "Clear Pixels",
        "note": "interpretable confounders in satellite imagery"
      },
      {
        "title": "Civilian targeting in Ukraine",
        "note": "satellite imagery and double machine learning"
      }
    ]
  },
  {
        "name": "Theory, perception and data",
    "items": [
      {
        "title": "Sequencing Peace",
        "note": "patterns of cooperation and public opinion on rapprochement"
      },
      {
        "title": "From algorithm to resolve",
        "note": "how forecasts shape support for preventive intervention"
      },
      {
        "title": "Diplomatic cables, 1871–1945",
        "note": "a historical dataset"
      },
      {
        "title": "Overoptimism and war",
        "note": "market anticipations of the costs of conflict"
      },
      {
        "title": "Causal model disagreement and the persistence of war",
        "note": "formal model"
      }
    ]
  }
]

export default function WorkInProgressPage() {
  return (
    <>
      <section className="py-16 hero-background-network-image">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-3">Work in progress</h1>
          <p className="text-lg text-gray-600 font-light max-w-3xl">
            Manuscripts in preparation from the PaCE Conflict Research Lab. Titles and descriptions are provisional
            and the work is not yet peer reviewed.
          </p>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {groups.map(g => (
            <div key={g.name}>
              <h2 className="text-2xl font-light text-gray-900 mb-4 border-b border-gray-200 pb-2">{g.name}</h2>
              <ul className="space-y-4">
                {g.items.map(it => (
                  <li key={it.title} className="border-l-2 border-pace-red pl-4">
                    <p className="text-gray-900">{it.title}</p>
                    {it.note ? <p className="text-gray-600 text-sm mt-0.5">{it.note}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
