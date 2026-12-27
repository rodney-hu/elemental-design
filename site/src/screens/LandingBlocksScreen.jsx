import React from "react";
import { Badge } from "@ds/core/Badge.jsx";
import { Button } from "@ds/core/Button.jsx";
import { Card } from "@ds/core/Card.jsx";
import CodeBlock from "../CodeBlock.jsx";
import { PricingCard } from "@ds/marketing/PricingCard.jsx";
import { TestimonialCard } from "@ds/marketing/TestimonialCard.jsx";

export default function LandingBlocksScreen() {
  return (
    <main className="shell-main">
      <h1 className="sr-only">Landing blocks</h1>
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} data-halo-bloom="avatar">
        <div className="sec-head" data-reveal>
          <Badge element="avatar" style={{ width: 'fit-content' }}>08. SaaS &amp; Landing Blocks</Badge>
          <h2>Pricing &amp; Testimonials</h2>
          <p>Pre-built landing page layouts designed for conversion.</p>
        </div>
        <div className="grid3" style={{ alignItems: 'center', gap: '2rem' }} data-stagger data-spotlight-group>
          <PricingCard
            tier={<Badge element="air" dot style={{ width: 'fit-content' }}>Starter</Badge>}
            name="Starter" price="$19"
            description="Essential single-hue tokens and core components."
            action={<Button variant="outline" fullWidth>Start Free Trial</Button>}
          />
          <PricingCard
            featured
            ribbon={<Badge element="fire">Recommended</Badge>}
            tier={<Badge element="fire" style={{ width: 'fit-content' }}>Core Pro</Badge>}
            name="Core Pro" price="$49"
            description="Full component suite, unified five-state motion, and Tailwind v4 preset."
            action={<Button fullWidth>Activate Pro</Button>}
          />
          <PricingCard
            tier={<Badge element="aether" dot style={{ width: 'fit-content' }}>Enterprise</Badge>}
            name="Enterprise" price="$149"
            description="Custom scope styling, automated token guards, and dedicated support."
            action={<Button variant="outline" fullWidth>Contact Sales</Button>}
          />
        </div>
        <TestimonialCard
          data-reveal
          quote="The system stays out of the way until something changes. Dark obsidian and alabaster light both feel deliberate without competing colors."
          author="Maya Ortiz" role="Studio Lead"
        />
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderTop: '1px solid var(--color-border-subtle)', paddingTop: '4rem' }} data-halo-bloom>
        <div className="sec-head" data-reveal>
          <Badge element="fire" style={{ width: 'fit-content' }}>09. Installation Guide</Badge>
          <h2>How to Use in Any Tailwind v4 Project</h2>
          <p>One CSS import wires tokens, surfaces, and unified motion.</p>
        </div>
        <Card style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} data-reveal>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Install the tagged release and import the Tailwind v4 preset:</p>
          <CodeBlock>{'npm install github:rodney-hu/elemental-design#v2.0.0'}</CodeBlock>
          <CodeBlock>{'@import "tailwindcss";\n@import "elemental-design";'}</CodeBlock>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Import the 24 React primitives and optional motion runtime directly from package exports:</p>
          <CodeBlock>{'import { Button, Card, Badge } from "elemental-design/components";\nimport "elemental-design/motion.js";'}</CodeBlock>
        </Card>
      </section>
    </main>
  );
}

