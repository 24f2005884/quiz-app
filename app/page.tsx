import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-background py-10 px-4">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground text-balance">
            Anatomy Quiz
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Test your knowledge of human anatomy. Select one answer per question.
          </p>
        </header>

        {/* Quiz Form */}
        <form action="#" method="post">
          {/* Question 1 */}
          <fieldset className="mb-8 rounded-xl border border-border bg-card p-6 shadow-sm">
            <legend className="sr-only">Question 1</legend>
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              1. Which is the largest bone in the human body?
            </h2>
            <ul className="space-y-3 list-none pl-0">
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q1"
                    value="femur"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Femur</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q1"
                    value="tibia"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Tibia</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q1"
                    value="humerus"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Humerus</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q1"
                    value="radius"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Radius</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q1"
                    value="ulna"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Ulna</span>
                </label>
              </li>
            </ul>
          </fieldset>

          {/* Question 2 */}
          <fieldset className="mb-8 rounded-xl border border-border bg-card p-6 shadow-sm">
            <legend className="sr-only">Question 2</legend>
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              2. How many bones are in the adult human body?
            </h2>
            <ul className="space-y-3 list-none pl-0">
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q2"
                    value="186"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">186</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q2"
                    value="206"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">206</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q2"
                    value="256"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">256</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q2"
                    value="312"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">312</span>
                </label>
              </li>
            </ul>
          </fieldset>

          {/* Question 3 */}
          <fieldset className="mb-8 rounded-xl border border-border bg-card p-6 shadow-sm">
            <legend className="sr-only">Question 3</legend>
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              3. Which muscle is primarily responsible for breathing?
            </h2>
            <ul className="space-y-3 list-none pl-0">
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q3"
                    value="biceps"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Biceps</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q3"
                    value="diaphragm"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Diaphragm</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q3"
                    value="trapezius"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Trapezius</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q3"
                    value="deltoid"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Deltoid</span>
                </label>
              </li>
            </ul>
          </fieldset>

          {/* Question 4 */}
          <fieldset className="mb-8 rounded-xl border border-border bg-card p-6 shadow-sm">
            <legend className="sr-only">Question 4</legend>
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              4. Which organ is responsible for filtering blood and producing urine?
            </h2>
            <ul className="space-y-3 list-none pl-0">
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q4"
                    value="liver"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Liver</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q4"
                    value="kidney"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Kidney</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q4"
                    value="spleen"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Spleen</span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition-colors hover:bg-accent hover:text-accent-foreground has-[:checked]:border-primary has-[:checked]:bg-accent">
                  <input
                    type="radio"
                    name="q4"
                    value="pancreas"
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className="text-foreground">Pancreas</span>
                </label>
              </li>
            </ul>
          </fieldset>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Submit Answers
            </button>
          </div>
        </form>

        {/* Footer */}
        <footer className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>Anatomy Quiz &mdash; All questions are static HTML content.</p>
        </footer>
      </div>
    </main>
  )
}