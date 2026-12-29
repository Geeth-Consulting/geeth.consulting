export interface Theme {
  /** The same id as in src/styles/themes/_definitions.scss, which holds the colors. */
  id: string;
  name: string;
  /** Dark by nature: choosing it switches to dark mode. */
  dark?: boolean;
}

export interface ThemeGroup {
  name: string;
  themes: readonly Theme[];
}

/** The theme picker's list. Names and groups follow https://www.uistyleguide.com/. */
export const THEME_GROUPS: readonly ThemeGroup[] = [
  {
    name: 'GEETH',
    themes: [
      { id: 'geeth', name: 'GEETH' },
    ],
  },
  {
    name: 'Modern SaaS',
    themes: [
      { id: 'minimalism-swiss-style', name: 'Minimalism & Swiss Style' },
      { id: 'neumorphism', name: 'Neumorphism' },
      { id: 'glassmorphism', name: 'Glassmorphism' },
      { id: 'vibrant-block-based', name: 'Vibrant & Block-based', dark: true },
      { id: 'dark-mode-oled', name: 'Dark Mode (OLED)', dark: true },
      { id: 'claymorphism', name: 'Claymorphism' },
      { id: 'aurora-ui', name: 'Aurora UI' },
      { id: 'flat-design', name: 'Flat Design' },
      { id: 'soft-ui-evolution', name: 'Soft UI Evolution' },
      { id: 'bento-box-grid', name: 'Bento Box Grid' },
      { id: 'dimensional-layering', name: 'Dimensional Layering' },
      { id: 'swiss-modernism-2', name: 'Swiss Modernism 2.0' },
      { id: 'bento-grids', name: 'Bento Grids' },
      { id: 'editorial-grid-magazine', name: 'Editorial Grid / Magazine' },
    ],
  },
  {
    name: 'Retro & Nostalgia',
    themes: [
      { id: 'retro-futurism', name: 'Retro-Futurism', dark: true },
      { id: 'skeuomorphism', name: 'Skeuomorphism' },
      { id: 'y2k-aesthetic', name: 'Y2K Aesthetic' },
      { id: 'vaporwave', name: 'Vaporwave', dark: true },
      { id: 'pixel-art', name: 'Pixel Art', dark: true },
      { id: 'vintage-analog-retro-film', name: 'Vintage Analog / Retro Film' },
    ],
  },
  {
    name: 'Gaming & Entertainment',
    themes: [
      { id: '3d-hyperrealism', name: '3D & Hyperrealism', dark: true },
      { id: 'cyberpunk-ui', name: 'Cyberpunk UI', dark: true },
      { id: '3d-product-preview', name: '3D Product Preview' },
      { id: 'chromatic-aberration-rgb-split', name: 'Chromatic Aberration / RGB Split', dark: true },
    ],
  },
  {
    name: 'Accessibility & Ethical',
    themes: [
      { id: 'accessible-ethical', name: 'Accessible & Ethical' },
      { id: 'inclusive-design', name: 'Inclusive Design' },
      { id: 'e-ink-paper', name: 'E-Ink / Paper' },
    ],
  },
  {
    name: 'Experimental & Artistic',
    themes: [
      { id: 'brutalism', name: 'Brutalism' },
      { id: 'liquid-glass', name: 'Liquid Glass' },
      { id: 'neubrutalism', name: 'Neubrutalism' },
      { id: 'memphis-design', name: 'Memphis Design' },
      { id: 'exaggerated-minimalism', name: 'Exaggerated Minimalism' },
      { id: 'gen-z-chaos-maximalism', name: 'Gen Z Chaos / Maximalism' },
      { id: 'anti-polish-raw-aesthetic', name: 'Anti-Polish / Raw Aesthetic' },
      { id: 'gradient-mesh-aurora-evolved', name: 'Gradient Mesh / Aurora Evolved' },
    ],
  },
  {
    name: 'Nature & Organic',
    themes: [
      { id: 'organic-biophilic', name: 'Organic Biophilic' },
      { id: 'biomimetic-organic-2', name: 'Biomimetic / Organic 2.0', dark: true },
      { id: 'nature-distilled', name: 'Nature Distilled' },
    ],
  },
  {
    name: 'Motion & Interactive',
    themes: [
      { id: 'motion-driven', name: 'Motion-Driven' },
      { id: 'micro-interactions', name: 'Micro-interactions' },
      { id: 'kinetic-typography', name: 'Kinetic Typography' },
      { id: 'parallax-storytelling', name: 'Parallax Storytelling', dark: true },
      { id: 'tactile-digital-deformable-ui', name: 'Tactile Digital / Deformable UI' },
      { id: 'interactive-cursor-design', name: 'Interactive Cursor Design' },
    ],
  },
  {
    name: 'Futuristic & Tech',
    themes: [
      { id: 'zero-interface', name: 'Zero Interface' },
      { id: 'ai-native-ui', name: 'AI-Native UI' },
      { id: 'hud-scifi-fui', name: 'HUD / Sci-Fi FUI', dark: true },
      { id: 'spatial-ui-visionos', name: 'Spatial UI (VisionOS)' },
      { id: 'voice-first-multimodal', name: 'Voice-First Multimodal' },
    ],
  },
  {
    name: 'Landing Page Styles',
    themes: [
      { id: 'hero-centric-design', name: 'Hero-Centric Design' },
      { id: 'conversion-optimized', name: 'Conversion-Optimized' },
      { id: 'feature-rich-showcase', name: 'Feature-Rich Showcase' },
      { id: 'minimal-direct', name: 'Minimal & Direct' },
      { id: 'social-proof-focused', name: 'Social Proof-Focused' },
      { id: 'interactive-product-demo', name: 'Interactive Product Demo' },
      { id: 'trust-authority', name: 'Trust & Authority' },
      { id: 'storytelling-driven', name: 'Storytelling-Driven' },
    ],
  },
  {
    name: 'BI & Analytics',
    themes: [
      { id: 'data-dense-dashboard', name: 'Data-Dense Dashboard' },
      { id: 'heatmap-dashboard', name: 'Heatmap Dashboard' },
      { id: 'executive-dashboard', name: 'Executive Dashboard' },
      { id: 'realtime-monitoring', name: 'Real-Time Monitoring', dark: true },
      { id: 'drill-down-analytics', name: 'Drill-Down Analytics' },
      { id: 'comparative-analysis-dashboard', name: 'Comparative Analysis Dashboard' },
      { id: 'predictive-analytics', name: 'Predictive Analytics' },
      { id: 'user-behavior-analytics', name: 'User Behavior Analytics' },
      { id: 'financial-dashboard', name: 'Financial Dashboard' },
      { id: 'sales-intelligence-dashboard', name: 'Sales Intelligence Dashboard' },
    ],
  },
];

export const THEMES: readonly Theme[] = THEME_GROUPS.flatMap((group) => group.themes);

export const DEFAULT_THEME: Theme = THEMES[0];
