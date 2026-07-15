<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# 🚫 Anti-AI Slop Guidelines (Design & Writing)

A set of rules to prevent interfaces and copy from looking like generic, templated AI defaults.

---

## 🎨 Visual Design: Avoiding AI Defaults

### 1. Reject the Three "AI Design Archetypes"
AI-generated design clusters heavily around three default styles. Unless explicitly requested by the brief, avoid default choices that lean into these:
- **The "Cream & Serif" Default**: Warm cream background (near `#F4F1EA`), paired with a high-contrast serif display font and a terracotta/clay accent.
- **The "Dark Cyber" Default**: Near-black background with a single bright acid-green, neon cyan, or vermilion accent.
- **The "Newspaper" Default**: Broadsheet-style layout with hairline rules, zero border-radius, and extremely dense, multi-column layouts.

### 2. Avoid Template Layout Clichés
- **The Generic Hero Block**: A big number, a small label, a short paragraph, and a gradient accent. Only use stats blocks if they are truly the best way to display the data, not as a default landing page space-filler.
- **Decorative Layout Elements**: Ensure structural devices (dividers, borders, numbering, lines, and labels) encode true relationships about the content rather than serving as neutral decoration.
- **Decorative Numbering**: Placing sequential markers like `01`, `02`, `03` next to items when the content is *not* a sequence (e.g., non-sequential features or cards). Order should only be numbered if sequence carries vital information.
- **Bubbly & Over-Decorated UI**: Steer clear of oversized border radii, heavy soft colorful drop shadows, or generic, unopinionated color gradients. Let spacing and typography carry the structure.

### 3. Intentional Typography & Motion
- **Characterful Typography**: Pair display and body faces intentionally rather than using a single neutral font family for everything. Set a clear type scale with intentional weights, widths, and letter-spacing to make the text treatment a memorable, active part of the design.
- **Motion Restraint**: Leverage motion deliberately. Scattered, uncoordinated animations look like default AI template outputs. Choose one or two orchestrated moments (like a page-load reveal or subtle hover micro-interactions) and keep other elements quiet.

---

## ✍️ Copywriting: Avoiding AI Writing Slop

### 1. Eliminate Marketing & Startup Jargon
Avoid high-level, empty phrases that read like a pitch deck. Keep copy direct, literal, and factual:
- **No Grandiose Claims**: Ban phrases like *"revolutionizing the market"*, *"disrupting the industry"*, *"fundamentally redefining X"*, or *"frictionless, highly secure experience"*.
- **Write Plainly**: Describe what the product does in simple terms rather than trying to sell it. Explain features by how they benefit the user, not how complex the system is.

### 2. Write from the User's Perspective
- **System Terminology**: Use words the user understands and controls, not how the database or backend is structured (e.g., use *"Manage Notifications"* instead of *"Webhook Configuration"*).
- **Active Voice Controls**: Controls must say exactly what happens when used (*"Save Changes"*, not *"Submit"*). 
- **Vocabulary Cohesion**: Maintain consistent terminology through the entire user flow. For example, if a button says *"Publish"*, the succeeding toast notification must say *"Published"* (never mix in *"Submitted"*, *"Success"*, or *"Item Created"*).

### 3. Handle Failure & Empty States Professionally
- **No Vague or Apologetic Errors**: Errors should never apologize or be vague. State what went wrong and how to fix it in a professional, neutral tone rather than an emotional one.
- **Actionable Emptiness**: An empty screen or list is an invitation to take action. Never leave it blank with a sad face; show the direct path to resolve it (e.g., a button to add an item).

---

## 🧠 Mindset: Thinking Like a Top 1% Frontend Developer (15-Year Vet)

A 15-year veteran frontend developer doesn't just write code; they build a cohesive system and anticipate failure. Here is how they approach design and engineering:

### 1. Spend Boldness in One Place
- **The Signature Element**: A top-tier page doesn't try to make everything flashy. Pick one memorable interaction or component (a custom dashboard chart, a unique scroll effect, or an interactive preview) and design it perfectly. Keep everything else quiet, clean, and disciplined. 
- **Design by Subtraction**: Before completing a page, look at it and remove at least one unnecessary decoration, border, or accent. If it doesn't serve usability or structural clarity, it's noise.

### 2. Design for the "Bad Days" (Edge Cases first)
- **State Mastery**: Amateurs design for the perfect API response and fast connection. Veterans design for the edge cases:
  - *What if the network is extremely slow?* (Polished skeleton screens, not default spinners).
  - *What if the database returns empty?* (Instructive, engaging empty states).
  - *What if the API fails entirely?* (Clean, helpful error messaging with clear paths to retry).
  - *What if a user inputs a title that is 500 characters long?* (Robust layout clipping, text truncation, and flex wraps).
- **Perceived Performance**: Render the critical layout skeleton immediately. Zero Cumulative Layout Shift (CLS) is a non-negotiable metric.

### 3. Restraint Over Trends
- **Form Follows Function**: Never use a layout, animation, or visual device just because it's trendy. If you use a list, an indicator, or a timeline, make sure the order carries information the reader actually needs. 
- **Semantic Integrity**: Use HTML tags for what they are, not what they look like. Accessibility (ARIA, focus states, keyboard navigation) is built into the first pass, not tacked on as a checklist at the end.

### 4. Spacing is the Invisible Grid
- **Consistent Ratios**: Establish a strict spacing and typography scale (e.g., 4px grid system) and stick to it religiously. Irregular margins and ad-hoc paddings are the easiest way to make a page look cheap and amateurish.
- **Matched Complexity**: If your design is minimal, your execution must be hyper-precise. Spacing, alignment, borders, and contrast must carry the weight of the missing visual decorations.


