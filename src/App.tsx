import { Section } from "./components/Section";
import { AnimatedCheckbox } from "./components/AnimatedCheckbox";
import { CreativeCheckbox } from "./components/CreativeCheckbox";
import { IconCheckbox } from "./components/IconCheckbox";
import { IndeterminateCheckbox } from "./components/IndeterminateCheckbox";
import { GroupSelection } from "./components/GroupSelection";

export default function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-5 py-10 text-slate-100 md:px-10 md:py-16">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center md:mb-14">
          <h1 className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            Checkbox Showcase
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-400">
            A collection of custom checkbox interactions: animated marks,
            indeterminate states, icon toggles, creative styles, and group
            selections.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Section
            title="Animated checks"
            description="Motion-driven transitions for the classic checkmark."
          >
            <AnimatedCheckbox variant="pop" label="Pop in" />
            <AnimatedCheckbox variant="bounce" label="Bouncy spring" />
            <AnimatedCheckbox variant="draw" label="Line draw" />
            <AnimatedCheckbox variant="rotate" label="Spin reveal" />
            <AnimatedCheckbox variant="elastic" label="Elastic snap" />
            <AnimatedCheckbox variant="flip" label="3D flip" />
            <AnimatedCheckbox variant="slide" label="Slide in" />
            <AnimatedCheckbox variant="morph" label="Squircle morph" />
          </Section>

          <Section
            title="Creative check marks"
            description="Checkboxes that break away from the default square."
          >
            <CreativeCheckbox variant="gradient" label="Gradient fill" />
            <CreativeCheckbox variant="neon" label="Neon glow" />
            <CreativeCheckbox variant="glass" label="Glassmorphism" />
            <CreativeCheckbox variant="outline" label="Outline stroke" />
            <CreativeCheckbox variant="3d" label="3D press" />
            <CreativeCheckbox variant="soft" label="Soft pastel" />
            <CreativeCheckbox variant="sparkle" label="Sparkle burst" />
            <CreativeCheckbox variant="heart" label="Heart mark" />
            <CreativeCheckbox variant="star" label="Star mark" />
            <CreativeCheckbox variant="squircle" label="Squircle morph" />
          </Section>

          <Section
            title="Icon variations"
            description="Toggle between two meaningful icons in the checkbox."
          >
            <IconCheckbox variant="lock" />
            <IconCheckbox variant="eye" />
            <IconCheckbox variant="bell" />
            <IconCheckbox variant="volume" />
            <IconCheckbox variant="theme" />
            <IconCheckbox variant="like" />
            <IconCheckbox variant="save" />
          </Section>

          <Section
            title="Indeterminate states"
            description="Click each checkbox to cycle through unchecked, checked, and indeterminate."
          >
            <IndeterminateCheckbox
              variant="standard"
              label="Standard dash"
              initial="indeterminate"
            />
            <IndeterminateCheckbox
              variant="dash"
              label="Sliding dash"
              initial="indeterminate"
            />
            <IndeterminateCheckbox
              variant="split"
              label="Split dash"
              initial="indeterminate"
            />
            <IndeterminateCheckbox
              variant="scale"
              label="Scaling dash"
              initial="indeterminate"
            />
          </Section>

          <Section
            title="Group selections"
            description="Parent-child checkboxes with automatic indeterminate state."
            className="md:col-span-2 xl:col-span-2"
          >
            <GroupSelection />
          </Section>
        </div>

        <footer className="mt-14 text-center text-xs text-slate-600">
          Built with React, Tailwind CSS, Framer Motion & Lucide icons.
        </footer>
      </div>
    </main>
  );
}
