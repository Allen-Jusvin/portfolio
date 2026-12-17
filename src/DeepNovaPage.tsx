import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Database, Layers3, MapPin, ScanLine, ShieldCheck, Cpu, Waves } from 'lucide-react'

const fade = (reduce: boolean | null) => ({
  initial: reduce ? false : { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: reduce ? 0 : 0.5 },
})

const pipeline = [
  ['1', 'Side-Scan Input', 'Sonar imagery and optional navigation metadata enter the processing workflow.'],
  ['2', 'Data Ingestion', 'Images and metadata are parsed, validated, and prepared for analysis.'],
  ['3', 'Quality Assessment', 'The proposed system evaluates noise, contrast, dropouts, and shadow evidence.'],
  ['4', 'Adaptive Preprocessing', 'Quality-aware filtering and contrast enhancement preserve useful sonar boundaries.'],
  ['5', 'YOLO11n Detection', 'A lightweight multi-scale detector predicts candidate objects and confidence scores.'],
  ['6', 'SGF / SEGF Fusion', 'Sonar-aware evidence guides feature combinations and proposed SEGF refinement.'],
  ['7', 'Reliability Assessment', 'Confidence is combined with image and evidence dimensions to prioritize review.'],
  ['8', 'Geospatial Processing', 'Available ping and navigation metadata are associated with estimated locations.'],
  ['9', 'Dashboard & Reports', 'Review, export, mapping, and reporting are provided through application concepts.'],
]

const toc = [
  ['overview', 'Overview'], ['problem', 'Problem'], ['solution', 'Solution'], ['model', 'AI Model'],
  ['dataset', 'Dataset'], ['preprocessing', 'Preprocessing'], ['reliability', 'Reliability'],
  ['geospatial', 'Geospatial'], ['architecture', 'Architecture'], ['results', 'Results'], ['status', 'Status'],
]

export default function DeepNovaPage() {
  const reduce = useReducedMotion()
  const [activePipeline, setActivePipeline] = useState(0)
  useEffect(() => {
    document.title = 'AquaNova (DeepNova) | Allen Jusvin J'
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <main>
      <nav className="deepnova-nav" aria-label="AquaNova section navigation">
        <div className="container deepnova-nav-inner">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
      </nav>

      <section className="deepnova-hero">
        <div className="container deepnova-hero-grid">
          <motion.div {...fade(reduce)}>
            <span className="eyebrow">AI-Powered Marine Intelligence</span>
            <h1>AquaNova <span style={{color:'#a78bfa'}}>(DeepNova)</span></h1>
            <h2>Making the Invisible Beneath the Ocean Detectable.</h2>
            <p>An AI-powered underwater intelligence system designed to detect marine debris and man-made anomalies from Side-Scan Sonar imagery through deep learning, sonar-aware feature fusion, reliability assessment, and geospatial intelligence.</p>
            <div className="focus-row">
              {['Python','PyTorch','YOLO11n','OpenCV','Computer Vision','Geospatial Intelligence'].map(item => <span className="chip" key={item}>{item}</span>)}
            </div>
            <div className="hero-actions"><a className="button primary" href="#overview">Project Overview <ArrowRight size={16}/></a><a className="button" href="#architecture">Technical Architecture</a></div>
          </motion.div>
          <motion.div className="sonar-panel" {...fade(reduce)} role="img" aria-label="Illustrative concept of side-scan sonar anomaly visualization">
            <div className="sonar-label mono">SSS · CONCEPTUAL VIEW</div><div className="scan-line"/><div className="sonar-object"/>
          </motion.div>
        </div>
      </section>

      <section className="container"><div className="status-grid">
        {[['Status','In Development'],['Context','SIH 26057'],['Domain','Marine AI'],['Organization','MoES / NIOT']].map(([label,value]) => <div className="status-item" key={label}><span>{label}</span><strong>{value}</strong></div>)}
      </div></section>

      <Section id="overview" eyebrow="Project Overview" title="A focused system for difficult underwater evidence.">
        <p>AquaNova (DeepNova) explores how acoustic imagery, deep learning, and navigation context can support marine anomaly identification. The project addresses debris and man-made anomalies while explicitly separating implemented experiments from proposed system components.</p>
      </Section>

      <Section id="problem" eyebrow="The Problem" title="Understanding the challenges of underwater detection.">
        <p>Underwater environments are difficult to inspect because of poor visibility, depth, complex seabed structures, acoustic noise, and limitations of conventional inspection methods. Side-Scan Sonar produces acoustic imagery that helps identify objects and structures, but can contain speckle noise and ambiguous acoustic shadows.</p>
        <div className="card-grid">
          {[
            ['Speckle noise','Acoustic texture can obscure object boundaries.'],['Low contrast','Object and seabed intensity can remain visually close.'],['Natural look-alikes','Seabed structures may resemble man-made objects.'],
            ['Shadow ambiguity','Acoustic shadows can be informative or misleading.'],['Motion disturbances','Vehicle motion can create geometric distortions.'],['Sensor variation','Different sonar characteristics affect image appearance.'],
            ['Incomplete metadata','Navigation gaps complicate geographic localization.'],['False positives','Natural patterns can trigger incorrect detections.'],['Edge constraints','Underwater platforms need efficient, resource-aware inference.'],
          ].map(([title,text]) => <article className="card tech-card" key={title}><Waves size={20}/><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </Section>

      <Section id="solution" eyebrow="The Proposed Solution" title="From raw sonar imagery to actionable marine intelligence.">
        <p>The intended pipeline connects acoustic quality analysis, adaptive preprocessing, AI detection, evidence-guided fusion, reliability assessment, geospatial processing, and application reporting.</p>
        <div className="pipeline">
          {pipeline.map(([step,title],index) => <button className={activePipeline === index ? 'pipeline-step active' : 'pipeline-step'} type="button" key={title} onClick={() => setActivePipeline(index)}><span>{step}</span><strong>{title}</strong></button>)}
        </div>
        <motion.div key={activePipeline} className="pipeline-detail" {...fade(reduce)}>{pipeline[activePipeline][2]}</motion.div>
      </Section>

      <Section id="model" eyebrow="AI Model Architecture" title="Beyond conventional object detection.">
        <p>The YOLO11n baseline is investigated for lightweight multi-scale feature extraction, bounding-box prediction, object classification, and confidence estimation. A lightweight model is relevant for resource-constrained underwater platforms.</p>
        <div className="card-grid">
          <article className="card tech-card"><Layers3 size={22}/><h3>YOLO11n baseline</h3><p>Lightweight detection foundation for multi-scale visual inference.</p></article>
          <article className="card tech-card"><ScanLine size={22}/><h3>Sonar-Gated Feature Fusion</h3><p>Documented experiments combine local detail, acoustic context, and small-target branches through sonar-aware gating.</p></article>
          <article className="card tech-card"><ShieldCheck size={22}/><h3>Proposed SEGF refinement</h3><p>Noise, shadow, and seabed-context evidence may guide fusion. SEGF remains a proposed refinement, not a fully validated implementation.</p></article>
        </div>
        <motion.div className="architecture" {...fade(reduce)}>
          {[
            ['Input','Side-Scan Sonar Image'],
            ['Visual features','YOLO11n feature extraction'],
            ['Sonar evidence','Noise evidence · Acoustic-shadow evidence · Seabed context'],
            ['Fusion','Sonar-Evidence-Guided Fusion'],
            ['Output','Multi-scale detection · Object predictions'],
          ].map(([layer,items]) => <div className="architecture-row" key={layer}><div className="layer-name">{layer}</div><div className="layer-items"><span>{items}</span></div></div>)}
        </motion.div>
      </Section>

      <Section id="dataset" eyebrow="Dataset Engineering" title="Building a unified underwater sonar dataset.">
        <p>The proposed workflow is: original datasets → dataset inspection → image validation → annotation conversion → class mapping → duplicate detection → unified dataset → training / validation / testing. Dataset integration remains subject to further verification.</p>
        <div className="card-grid">
          {[['Sources explored','AquaScan-1K, AI4Shipwrecks, SubPipe, GhostVision, and Sonar-FLUX Synthetic'],['Data controls','Annotation consistency, class normalization, provenance, duplicate prevention, and survey-level separation'],['Candidate classes','Human / Diver, Shipwreck, Pipeline, Ghost Fishing Gear, and Other Man-Made Anomaly']].map(([title,text]) => <article className="card tech-card" key={title}><Database size={22}/><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </Section>

      <Section id="preprocessing" eyebrow="Adaptive Sonar Preprocessing" title="Improving the quality of acoustic imagery.">
        <p>The proposed raw-sonar workflow evaluates image quality, creates a quality map, applies adaptive enhancement, and passes the result to AI detection. Processing should preserve object boundaries and acoustic-shadow information.</p>
        <div className="card-grid">
          {[
            ['Median filtering','Speckle-noise reduction'],['Bilateral filtering','Edge-preserving denoising'],['CLAHE','Local contrast enhancement'],['Normalization','Intensity adjustment'],['Sharpening','Controlled boundary enhancement'],['Dropout identification','Detection of missing or unreliable regions'],
          ].map(([title,text]) => <article className="card tech-card" key={title}><ScanLine size={20}/><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </Section>

      <Section id="reliability" eyebrow="Reliability & Trust Engine" title="AI confidence is not the same as detection reliability.">
        <p>Model confidence is only the score assigned by the detector. Operational reliability is a broader proposed assessment that considers image quality and supporting sonar evidence.</p>
        <div className="formula"><code>S = 0.40C + 0.20Q + 0.15H + 0.15G + 0.10M</code><p className="muted" style={{marginTop:12}}>Conceptual prototype formula — not a scientifically validated measurement.</p></div>
        <div className="trust-grid">
          {[
            ['HIGH TRUST','Strong supporting evidence.','Strong model and evidence support.'],
            ['REVIEW','Detection needs manual verification.','Mixed confidence or partially consistent evidence.'],
            ['LOW TRUST','Insufficient evidence or likely false detection.','Weak evidence or poor image reliability.'],
          ].map(([label,title,text]) => <article className="card trust-card" key={label}><strong style={{color:label==='HIGH TRUST'?'#67d9ec':label==='REVIEW'?'#a78bfa':'#fda4af'}}>{label}</strong><p><b>{title}</b><br/>{text}</p></article>)}
        </div>
        <p style={{marginTop:16}}>Dimensions: model confidence · image quality · acoustic-shadow consistency · geometric validity · navigation metadata quality</p>
      </Section>

      <Section id="geospatial" eyebrow="Geospatial Intelligence" title="Turning sonar detections into location-aware information.">
        <p>When supported by ping and navigation information, detections can be associated with estimated coordinates. Complete metadata may enable a geotagged result; partial metadata may produce an approximate result with uncertainty; missing metadata should retain image or ping coordinates without claiming geographic localization.</p>
        <div className="card-grid">
          <article className="card tech-card"><MapPin size={22}/><h3>Available inputs</h3><p>Ping number, sonar range, vessel position and heading, towfish position, side, and navigation metadata.</p></article>
          <article className="card tech-card"><Layers3 size={22}/><h3>Processing concept</h3><p>Bounding box → ping association → metadata association → coordinate transformation → estimated location.</p></article>
          <article className="card tech-card"><MapPin size={22}/><h3>Conceptual map</h3><p>Illustrative markers only. No real GPS coordinates or survey positions are represented.</p></article>
        </div>
      </Section>

      <Section id="architecture" eyebrow="Complete System Architecture" title="Seven layers from acquisition to application.">
        <div className="architecture">
          {[
            ['Data acquisition','Side-Scan Sonar · Optional underwater camera · Navigation metadata'],
            ['Ingestion','Image parsing · Metadata extraction · Data validation'],
            ['Image processing','Acoustic quality analysis · Adaptive preprocessing · Noise and shadow assessment'],
            ['AI inference','YOLO11n · SGF / proposed SEGF · Multi-scale detection'],
            ['Reliability','Confidence assessment · Evidence consistency · Anomaly prioritization'],
            ['Geoint','Ping-to-coordinate processing · Location estimation · Mapping'],
            ['Application','Dashboard · Detection review · Reports · Data export'],
          ].map(([layer,items]) => <motion.div className="architecture-row" key={layer} {...fade(reduce)}><div className="layer-name">{layer}</div><div className="layer-items">{items.split(' · ').map(item => <span key={item}>{item}</span>)}</div></motion.div>)}
        </div>
      </Section>

      <Section eyebrow="Dashboard Concept" title="A unified interface for underwater anomaly analysis.">
        <p>The proposed dashboard unifies sonar viewing, detections, quality indicators, reliability categories, geographic mapping, review status, and export controls. Demonstration values would be clearly marked and never presented as real survey inference.</p>
        <div className="card-grid">
          {['Sonar image viewer','Detected object list','Confidence and quality','Reliability category','Geographic map','Review and export controls'].map(item => <article className="card tech-card" key={item}><Cpu size={20}/><h3>{item}</h3><p>Application concept for the proposed system.</p></article>)}
        </div>
      </Section>

      <Section eyebrow="Hardware & Edge Computing" title="Designed for real-world underwater environments.">
        <p>The hardware concept includes side-scan sonar, a Raspberry Pi 5 or suitable edge computer, optional underwater camera, proposed current-assisted energy harvesting, power management, acoustic modem communication, and a surface gateway. Processing is envisioned as offline-first with local inference and synchronization when connectivity becomes available.</p>
        <p style={{marginTop:12}}>These components are proposed concepts, not a fully deployed autonomous underwater vehicle.</p>
      </Section>

      <Section id="results" eyebrow="Experimental Results" title="Recorded model-development exploration.">
        <div className="metrics">
          <div className="metric"><strong>0.281</strong><span>Recorded mAP@0.5</span></div>
          <div className="metric"><strong>0.328</strong><span>Recorded recall</span></div>
          <div className="metric"><strong>~2.45M</strong><span>Parameters</span></div>
          <div className="metric"><strong>~9.3–9.5 ms</strong><span>Recorded inference latency</span></div>
        </div>
        <p style={{marginTop:20}}>The SGF experiment transferred 292 of 581 compatible pretrained model items. These values are recorded experimental observations and do not prove superiority over a baseline. No precision, F1 score, accuracy, epoch count, dataset size, or benchmark comparison is claimed.</p>
      </Section>

      <Section id="status" eyebrow="Development Status" title="Experimentation, implementation, and future work.">
        <div className="card-grid">
          <article className="card tech-card"><ShieldCheck size={22}/><h3>Documented</h3><p>YOLO11n experimentation · SGF architectural experiments · Partial pretrained-weight transfer</p></article>
          <article className="card tech-card"><Layers3 size={22}/><h3>Further development</h3><p>SEGF validation · Dataset unification · Adaptive preprocessing · Reliability engine · Geospatial processing · Dashboard</p></article>
          <article className="card tech-card"><Cpu size={22}/><h3>Deployment roadmap</h3><p>Edge inference · Acoustic communication · Hardware integration · Event storage and synchronization</p></article>
        </div>
      </Section>

      <Section eyebrow="Personal Contribution" title="Architecture, research, and system design.">
        <p>Worked on the project architecture, sonar dataset strategy, AI model development, custom feature-fusion experimentation, image-processing workflows, reliability assessment design, and the overall underwater detection system architecture.</p>
      </Section>

      <Section eyebrow="Future Scope" title="Where the system can evolve.">
        <div className="card-grid">
          {['Real sonar hardware integration','Sonar-specific feature fusion','False-positive control','Survey-level evaluation','Robust geospatial localization','Edge optimization','Acoustic communication','Semi-autonomous debris retrieval'].map(item => <article className="card tech-card" key={item}><ArrowRight size={18}/><h3>{item}</h3></article>)}
        </div>
      </Section>

      <section className="deep-section"><div className="container"><motion.div {...fade(reduce)}><span className="eyebrow">Technology Stack</span><h2>Built with practical and edge-ready technologies.</h2></motion.div><div className="card-grid">
        {[
          ['AI / ML','Python · PyTorch · Ultralytics YOLO11n'],['Image Processing','OpenCV · NumPy'],['Data Processing','Pandas'],['Backend','FastAPI'],['Dashboard','Streamlit'],['Visualization','Folium · Plotly'],['Storage','SQLite · JSON'],['Deployment roadmap','ONNX · TensorRT'],
        ].map(([title,text]) => <article className="card tech-card" key={title}><h3>{title}</h3><p>{text}</p></article>)}
      </div><Link className="back-link" to="/#projects"><ArrowLeft size={16}/> Back to portfolio</Link></div></section>
    </main>
  )
}

function Section({ id, eyebrow, title, children }: { id?: string; eyebrow: string; title: string; children: ReactNode }) {
  const reduce = useReducedMotion()
  return <section className="deep-section" id={id}><div className="container"><motion.div {...fade(reduce)}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></motion.div><motion.div {...fade(reduce)}>{children}</motion.div></div></section>
}
