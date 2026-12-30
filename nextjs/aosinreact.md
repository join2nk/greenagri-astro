# AOS in React / Next.js

[AOS](https://github.com/michalsnik/aos) only needs to be started once in the
browser. After that, `data-aos` attributes work in JSX exactly as in HTML.

## 1. Install

```bash
npm i aos
npm i -D @types/aos
```

## 2. Create `components/AosProvider.tsx`

```tsx
"use client";

import AOS from "aos";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function AosProvider() {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({ once: true, duration: 1000 });
  }, []);

  // Client-side navigation swaps the DOM without a page load, so re-scan it.
  useEffect(() => {
    AOS.refreshHard();
  }, [pathname]);

  return null;
}
```

## 3. Add it to `app/layout.tsx`

```tsx
import AosProvider from "@/components/AosProvider";
import "aos/dist/aos.css";

// inside <body>
<AosProvider />
{children}
```

## 4. Use it

```tsx
<h2 data-aos="fade-up">Title</h2>
<img data-aos="zoom-in" data-aos-delay="200" src="/rice-1.webp" alt="Rice" />
```

Pages and components using `data-aos` can stay server components. This works
with static export.

## Common animations

`fade-up` `fade-down` `fade-left` `fade-right` `zoom-in` `flip-left` `slide-right`

Options per element: `data-aos-delay` (0–3000, steps of 50),
`data-aos-duration`, `data-aos-once`.

## Gotchas

- **Keep `className` static on `data-aos` elements.** AOS adds its own classes;
  when React rewrites a changing `className`, they are lost and the element
  disappears. Put dynamic classes on a child or parent.
- **Don't put `transform` classes (`hover:scale-105`, `translate-*`) on the same
  element.** AOS animates `transform`; wrap the element in a `<div data-aos>`.
- **Content stays hidden?** Check that `aos/dist/aos.css` is imported and
  `<AosProvider />` is rendered.
- **Sideways scrollbar** from `fade-left` / `fade-right`: add
  `overflow-x: hidden` to `body`.
- **Skip an animation** with `data-aos={flag ? "fade-up" : undefined}`, not
  `false`.
