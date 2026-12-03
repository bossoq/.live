export interface Project {
  name: string
  demo?: string
  github: string
}

// Newest first, by when each linked repo was created.
export const projects: Project[] = [
  {
    name: 'mhi2MQTT',
    github: 'https://github.com/bossoq/mhi2MQTT'
  },
  {
    name: 'Supapanya Tutoring School',
    demo: 'https://supapanya.com',
    github: 'https://github.com/bossoq/supapanya-sveltekit'
  },
  {
    name: 'ORA Good Cat Workarounds',
    demo: 'https://goodcat.bossoq.live',
    github: 'https://github.com/bossoq/ora-goodcat-workaround'
  },
  {
    name: 'Spinner',
    demo: 'https://spinner.bossoq.live',
    github: 'https://github.com/bossoq/spinner'
  },
  {
    name: 'Streaming Tools',
    github: 'https://github.com/bossoq/streaming-tools'
  },
  {
    name: 'ODD แ OUT',
    demo: 'https://odd-aer-out.bossoq.live',
    github: 'https://github.com/bossoq/odd-aer-out'
  },
  {
    name: 'สร้าง คำ เสี่ยว',
    demo: 'https://siewword.bossoq.live',
    github: 'https://github.com/bossoq/siew-generator'
  },
  {
    name: 'SET Market Return Calculator',
    demo: 'https://mktreturn.bossoq.live',
    github: 'https://github.com/bossoq/MarketStatisticsReact'
  }
]
