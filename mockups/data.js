// Shared CV content for the design mockups.
// Facts follow the approved public/private matrix in /.private.
// Keep public copy free of business metrics, internal tool names, and team dynamics.

window.CV = {
  name: 'Shreyas Kamath',
  fullName: 'Shreyas Kamath Kalasa Mohandas',
  role: 'Senior Machine Learning Engineer',
  company: 'SimpliSafe',
  location: 'Sunnyvale, CA',
  email: 'shreyaskamathkm@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/shreyaskamath/',
    github: 'https://github.com/shreyaskamathkm',
    scholar: 'https://scholar.google.com/citations?user=dMTASX8AAAAJ&hl=en',
  },
  summary:
    'Computer vision engineer with a research background: 10 years across detection, segmentation, and multimodal systems, and 5 years turning research into production systems on cloud and edge.',
  summaryLong:
    'Computer vision engineer with a research background. Ten years across detection, segmentation, and multimodal systems; five years turning research into production systems on cloud and edge. I work where perception meets the physical world, across security, edge AI, robotics, and health. The work usually comes down to a hard constraint: latency, power, noisy data, or trust. I own the system from data curation to deployment, and I build the training and evaluation infrastructure that make each release repeatable.',
  stats: [
    { value: '10', label: 'years in computer vision', detail: 'research + production' },
    { value: '5', label: 'years shipping ML', detail: 'cloud + edge' },
    { value: '22', label: 'peer-reviewed papers', detail: 'IEEE · SPIE · MDPI' },
    { value: '5', label: 'granted patents', detail: '4 more pending' },
    { value: '680+', label: 'citations', detail: 'h-index 11' },
    { value: '187', label: 'peer reviews', detail: 'Web of Science' },
  ],
  roles: [
    {
      tier: 'flagship',
      label: 'Current role',
      company: 'SimpliSafe',
      title: 'Senior Machine Learning Engineer',
      period: 'Jul 2025 - Present',
      location: 'Boston, MA',
      current: true,
      glance: [
        {
          label: 'Scope',
          text: 'Led the production detection rebuild: a smaller cloud model and a new edge detector.',
        },
        {
          label: 'Leadership',
          text: 'Made the case for FP16 TensorRT over the PyTorch serving path and mentored junior ML engineers.',
        },
        {
          label: 'Customer impact',
          text: 'Fewer false alarms at matched recall; the new detector shipped across the device fleet.',
        },
        {
          label: 'Org impact',
          text: 'The team now reuses the training and evaluation infrastructure I built.',
        },
      ],
      beats: [
        {
          no: '01',
          title: 'Curate the long tail',
          text: 'The field data was diverse: different times of day, seasons, and sensor modes. The training set had to reflect that. I built a curation pipeline that used open-vocabulary detection and embeddings to find the long tail, turning a much larger corpus into a focused training pool.',
        },
        {
          no: '02',
          title: 'Build the next-generation model',
          text: 'I built the next-generation model on a distributed Ray pipeline. At matched recall, it produced significantly fewer false positives than the previous production model, and it was smaller and faster at comparable mAP. Smaller was also better.',
        },
        {
          no: '03',
          title: 'Build the shared offline evaluation tool',
          text: 'There was no shared offline evaluation tool, so every comparison was a one-off. I built one that made the trade-off explicit: same data, same evaluation, same hardware budget. It became the template for later releases.',
        },
        {
          no: '04',
          title: 'Make it the default',
          text: 'I made the case for switching cloud serving from the PyTorch model to FP16 TensorRT. Combined with the smaller model, that switch made real-time inference the default path. On the edge, the new detector shipped across the device fleet.',
        },
      ],
      reflection:
        'When I started, there was no repeatable training process yet, so I built one. Then I learned that inference is not something you set once and forget. Customer data could disappear under data-retention rules, so the pipeline had to work with whatever data was still there. The metrics looked good, but I kept asking a different question: what were the misses we weren’t seeing? Reviewing failure cases visually, I found systematic errors on distant objects, where the signal was too small to separate one class from another. The pipelines and evaluation setup I built became shared infrastructure; the next iteration was much faster because we weren’t starting over.',
      bullets: [
        'Led the production detection rebuild: a smaller cloud model with fewer false alarms at matched recall.',
        'Shipped a new edge detector across the device fleet.',
        'Built the Ray training and shared evaluation infrastructure the team now reuses.',
        'Made the case for FP16 TensorRT over the PyTorch serving path; it became the default.',
        'Mentoring junior ML engineers to production standard.',
      ],
      stack: ['PyTorch', 'Ray', 'TensorRT', 'Open-vocab curation', 'AWS'],
    },
    {
      tier: 'field-note',
      label: 'Field note · 01',
      company: 'SimpliSafe',
      title: 'Computer Vision Engineer II',
      period: 'Jul 2023 - Jun 2025',
      location: 'Boston, MA',
      glance: [
        {
          label: 'Scope',
          text: 'Curated the 150K RGB/NIR set that shifted cloud training to abundant real customer imagery.',
        },
        {
          label: 'Patents',
          text: 'Co-invented two granted patents: speed-based motion filtering on edge, and frame selection for VLM and annotation.',
        },
        {
          label: 'Leadership',
          text: 'Built the DDP training POC on Ray that became the standard for later training and inference work.',
        },
        {
          label: 'Impact',
          text: 'Retrained the production detector on the new data through the Ray pipeline; fewer events reached human reviewers.',
        },
      ],
      beats: [
        {
          no: '01',
          title: 'Filter the edge',
          text: 'We co-invented a patent for speed-based image processing that filtered small, fast-moving objects like rain, dust, and insects out of motion detection. That cut false alerts before they reached the detector.',
        },
        {
          no: '02',
          title: 'Select the frames',
          text: 'We co-invented a second patent for frame selection. Instead of passing entire videos to a vision-language model, it kept the crucial frames and dropped the redundant ones. That cut processing time and manual review effort, and fed the annotation pipeline.',
        },
        {
          no: '03',
          title: 'Curate the data',
          text: 'The cloud detector was sending events to human reviewers that never should have reached them. The fix started with the data. The data team handled ingestion and annotation; I removed duplicates and cleaned the annotated frames into a 150K curated RGB/NIR set built on real customer imagery.',
        },
        {
          no: '04',
          title: 'Train on Ray',
          text: 'I retrained the production cloud detector on that set through a distributed Ray pipeline. Fewer events reached human reviewers, and the result led to a much larger data investment. Separately, I built the DDP training POC on the first-generation cloud model; the pattern became the team’s standard for later training and inference work.',
        },
      ],
      bullets: [
        'Co-invented two granted patents: speed-based motion filtering on edge, and frame selection for VLM and annotation.',
        'Curated the 150K RGB/NIR training set that shifted cloud training to abundant real customer imagery.',
        'Retrained the production cloud detector through a distributed Ray pipeline; fewer events reached human reviewers.',
        'Built the DDP training POC on Ray that became the team’s standard for later training and inference work.',
      ],
      stack: ['PyTorch', 'Ray', 'YOLO', 'MLflow', 'CLIP'],
    },
    {
      tier: 'field-note',
      label: 'Field note · 02',
      company: 'SimpliSafe',
      title: 'Computer Vision Engineer I',
      period: 'Jan 2022 - Jul 2023',
      location: 'Boston, MA',
      glance: [
        {
          label: 'Scope',
          text: 'Trained the edge model on the available data, then iterated on the architecture when it underperformed.',
        },
        {
          label: 'Patent',
          text: 'Co-invented the ROI-aware architecture behind U.S. Patent No. 11,922,669.',
        },
        {
          label: 'Engineering',
          text: 'Moved to three-section panoramic inference, then compressed the model by half to make three passes viable.',
        },
        {
          label: 'Outcome',
          text: 'Our models beat the vendor in testing, so we replaced the third-party detector with our own.',
        },
      ],
      beats: [
        {
          no: '01',
          title: 'Train the edge model',
          text: 'One of my first tasks was to train an edge model on the data we had. It worked, but it was not good enough.',
        },
        {
          no: '02',
          title: 'Crop the motion',
          text: 'We devised an ROI-aware architecture: find where motion exists, crop around it, and run the model on that crop. That work became U.S. Patent No. 11,922,669.',
        },
        {
          no: '03',
          title: 'Go panoramic',
          text: 'Next we tried panoramic detection: split the frame into three sections and run inference on each. That work became a second patent application, but the hardware could not handle three passes at the required latency.',
        },
        {
          no: '04',
          title: 'Compress for speed',
          text: 'I developed a compression method that cut the model size by half with minimal mAP loss. That reduced latency enough to run inference three times per frame.',
        },
      ],
      note: 'Also wrote pytest and unit tests for the release path.',
      bullets: [
        'Trained the edge model on the data we had.',
        'Co-invented the ROI-aware architecture behind U.S. Patent No. 11,922,669.',
        'Designed three-section panoramic inference and compressed the model by half to make three passes viable.',
        'Our models beat the third-party vendor in testing and replaced it.',
        'Wrote pytest and unit tests for the release path.',
      ],
      stack: ['PyTorch', 'ONNX', 'NNI', 'pytest'],
    },
    {
      tier: 'brief',
      label: 'Brief / Doctoral research',
      company: 'Tufts University',
      title: 'Graduate Research Assistant',
      period: 'Sep 2016 - Dec 2021',
      location: 'Medford, MA',
      glance:
        'Built the AI pipeline for a $419K NIH R21 dietary assessment platform and helped design and release TDFace, a 100K+ image multimodal face database used by researchers worldwide.',
      story:
        'My doctoral work sat between biometrics and nutrition. I architected the AI pipeline for an NIH-funded dietary assessment platform: FTNet segmentation, DTTNet depth estimation, and calorie prediction in PyTorch and OpenCV. Alongside it, I helped design and release TDFace as a common benchmark for heterogeneous face recognition. The segmentation work improved on the prior state of the art by 2% mIoU, and the thermal emotion model reached 96.2% accuracy.',
      bullets: [
        'Architected the AI pipeline for a $419K NIH R21 dietary assessment platform.',
        'Helped design and release TDFace, a 100K+ image, seven-modality face database used by researchers worldwide.',
        'Beat the prior segmentation state of the art by 2% mIoU; 96.2% thermal emotion recognition.',
      ],
      stack: ['PyTorch', 'OpenCV', 'FTNet', 'DTTNet', 'XGBoost'],
    },
    {
      tier: 'brief',
      label: 'Brief / Industry internship',
      company: 'Rapiscan AS&E',
      title: 'Computer Vision & Deep Learning Intern',
      period: 'May 2019 - Aug 2019',
      location: 'Billerica, MA',
      glance:
        'Improved X-ray contraband detection with a Mask R-CNN and expanded the training set using conditional GANs.',
      story:
        'A summer on the data problem behind security screening: I trained a Mask R-CNN in TensorFlow and Keras on real X-ray data, then used conditional GANs to generate contraband images and expand the training set. The extra data reduced overfitting when labeled examples were scarce.',
      bullets: [
        'Improved X-ray contraband detection with a Mask R-CNN.',
        'Expanded the training set with conditional GANs when labeled examples were scarce.',
      ],
      stack: ['TensorFlow', 'Keras', 'Mask R-CNN', 'cGAN'],
    },
    {
      tier: 'brief',
      label: 'Brief / Master’s research',
      company: 'The University of Texas at San Antonio',
      title: 'Graduate Research Assistant',
      period: 'Oct 2015 - Feb 2016',
      location: 'San Antonio, TX',
      glance:
        'Developed a feedback-based fingerprint enhancement algorithm and classified fingerprints at 86.2% with handcrafted features and SVMs.',
      story:
        'My master’s work centered on fingerprint quality: a feedback-based enhancement algorithm built around a new quality measure, paired with a classifier using handcrafted features and support vector machines. It reached 86.2% accuracy.',
      bullets: [
        'Developed a feedback-based fingerprint enhancement algorithm with a new quality measure.',
        'Classified fingerprints at 86.2% with handcrafted features and SVMs.',
      ],
      stack: ['MATLAB', 'Python', 'SVM', 'SIFT'],
    },
  ],
  projects: [
    {
      number: '01',
      title: 'TDFace',
      kicker: 'Multimodal biometrics database',
      description:
        'A 100K+ image face database spanning seven modalities: visible, NIR, thermal, sketch, video, LYTRO, and 3D. Researchers use it worldwide as a benchmark for heterogeneous face recognition.',
      stats: ['100K+ images', '7 modalities', '112 participants'],
      link: 'https://github.com/kpvisionlab/Tufts-Face-Database',
      linkLabel: 'View database',
    },
    {
      number: '02',
      title: 'FTNet',
      kicker: 'Thermal semantic segmentation',
      description:
        'A feature transverse network for thermal image segmentation. Official PyTorch implementation of the IEEE Access paper, built for low-contrast thermal scenes.',
      stats: ['IEEE Access 2021', '+2% mIoU', 'PyTorch'],
      link: 'https://github.com/shreyaskamathkm/FTNet',
      linkLabel: 'View repository',
    },
    {
      number: '03',
      title: 'YOLO Toolkit',
      kicker: 'Detection, packaged',
      description:
        'A batteries-included fork of the MultimediaTechLab YOLO codebase, with one-command setup, CI/CD, and ONNX export for YOLOv9, YOLOv7, and YOLO-RD.',
      stats: ['20 releases', 'MIT licensed', 'ONNX'],
      link: 'https://github.com/shreyaskamathkm/yolo',
      linkLabel: 'View repository',
    },
    {
      number: '04',
      title: 'Video Similarity Search',
      kicker: 'Vision-language retrieval',
      description:
        'Natural-language search over video libraries using Open-CLIP embeddings and Milvus vector retrieval for fast semantic lookup.',
      stats: ['Open-CLIP', 'Milvus', 'Python'],
      link: 'https://github.com/shreyaskamathkm/Video-Similarity-Search',
      linkLabel: 'View repository',
    },
  ],
  skills: [
    {
      label: 'ML & Vision',
      text: 'Object detection & tracking · Semantic segmentation · Monocular depth estimation · Multimodal & vision-language models · Generative AI (diffusion, GANs)',
    },
    {
      label: 'ML Systems',
      text: 'Ray Data / Train · Distributed training (DDP) · Multi-GPU · MLflow · Docker',
    },
    {
      label: 'Optimization',
      text: 'Quantization · Pruning · ONNX · TensorRT FP16 · Real-time edge & cloud inference',
    },
    {
      label: 'Cloud & Data',
      text: 'AWS (S3, Athena, Bedrock, EC2) · SQL · Hex · Amazon Nova',
    },
    {
      label: 'Languages & Libraries',
      text: 'Python · C++ (basic) · Bash · PyTorch / Lightning · OpenCV · NumPy · pandas · scikit-learn',
    },
  ],
  patents: {
    granted: [
      'Object detection via regions of interest. U.S. Patent No. 11,922,669, issued 5 Mar 2024.',
      'Fusion-based sensing intelligence and reporting. U.S. Patent No. 12,664,756, issued 23 Jun 2026.',
      'System and method for multimedia analytic processing and display. U.S. Patent No. 11,450,087, issued 20 Sep 2022.',
      'Speed-based image processing. U.S. Patent No. 12,743,938, issued 22 Sep 2026.',
      'Frame selection. U.S. Patent No. 12,802,240, issued 17 Nov 2026.',
    ],
    pending: [
      'Detection and identification of defects using artificial intelligence analysis of multi-dimensional information data. U.S. Pub. 2025/0005942 A1, filed 2 Jan 2025.',
      'Deep perceptual image enhancement. U.S. Pub. 2024/0062530 A1, filed 22 Feb 2024.',
      'Food and nutrient estimation, dietary assessment, evaluation, prediction, and management. U.S. Pub. 2024/0055101 A1, filed 15 Feb 2024.',
      'Object detection via panoramic image regions of interest. U.S. Pub. 2025/0182432 A1, filed 1 Dec 2023.',
    ],
    urls: {
      granted: [
        'https://patents.google.com/patent/US11922669B1/en',
        'https://patents.google.com/patent/US12664756B2/en',
        'https://patents.google.com/patent/US11450087B2/en',
        'https://patents.google.com/patent/US12743938B1/en',
        'https://patentsgazette.uspto.gov/week46/OG/html/1552-3/US12802240-20261117.html',
      ],
      pending: [
        'https://patents.google.com/patent/US20250005942A1/en',
        'https://patents.google.com/patent/US20240062530A1/en',
        'https://patents.google.com/patent/US20240055101A1/en',
        'https://patents.google.com/patent/US20250182432A1/en',
      ],
    },
  },
  papers: [
    {
      title: 'A comprehensive database for benchmarking imaging systems',
      venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence',
      year: '2018',
      authors: 'Panetta, Wan, Agaian, Rajeev, Kamath, et al.',
    },
    {
      title: 'Deep perceptual image enhancement network for exposure restoration',
      venue: 'IEEE Transactions on Cybernetics',
      year: '2022',
      authors: 'Panetta, Kamath, Rao, Agaian',
    },
    {
      title: 'FTNet: Feature transverse network for thermal image semantic segmentation',
      venue: 'IEEE Access',
      year: '2021',
      authors: 'Panetta, Kamath, Rajeev, Agaian',
    },
    {
      title: 'Thermal single-image super-resolution: Demosaicking using deep fusion framework',
      venue: 'Symmetry',
      year: '2026',
      authors: 'Bayramyan, Agaian, Kamath',
    },
    {
      title: 'DTTNet: Deep transverse network for monocular depth estimation',
      venue: 'SPIE Multimodal Image Exploitation and Learning',
      year: '2022',
      authors: 'Kamath, Rajeev, Panetta, Agaian',
    },
    {
      title: 'TERNet: A deep learning approach for thermal face emotion recognition',
      venue: 'SPIE Mobile Multimedia / Image Processing',
      year: '2019',
      authors: 'Kamath, Rajendran, Wan, Panetta, Agaian',
    },
  ],
  education: [
    {
      degree: 'Ph.D. in Electrical and Computer Engineering',
      school: 'Tufts University',
      year: 'Feb 2022',
      note: 'Dissertation on multimodal AI for biometrics and nutrition science · Advisor: Dr. Karen Panetta',
    },
    {
      degree: 'M.S. in Electrical and Computer Engineering',
      school: 'The University of Texas at San Antonio',
      year: 'May 2016',
      note: 'Thesis on fingerprint image quality assessment, verification, and detection · Advisor: Dr. Sos S. Agaian',
    },
  ],
  awards: [
    'Stern Endowed Graduate Research Fellowship (2020, 2021)',
    'School of Engineering Award for Outstanding Academic Scholarship (2020)',
    'Graduate Student Research Competition Award (2019)',
    'Second Place, Sight and Life Competition, American Society for Nutrition (2018)',
  ],
  service: [
    '187 peer reviews; top 1-2% by verified review volume (Web of Science)',
    'Invited reviewer, European Research Council (2025)',
    'Guest editor, Electronics (2025)',
    'IEEE Transactions on Artificial Intelligence (2021-present)',
    'IEEE Transactions on Systems, Man, and Cybernetics (2018-present)',
    'IEEE Access (2019, 2025)',
    'IEEE Transactions on Consumer Electronics (2025)',
    'IEEE Open Journal of the Computer Society (2025)',
    'MDPI (2022-present)',
  ],
};
