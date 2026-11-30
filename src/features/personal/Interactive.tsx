"use client";

import {
  Children,
  cloneElement,
  createElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactElement,
  type ReactNode,
} from "react";

/** Same DOM geometry as the reference, with React-controlled entrance motion. */
export function Reveal({
  as = "div",
  children,
  className = "",
  style,
  ...props
}: {
  as?: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  [key: string]: unknown;
}) {
  const element = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
    );
    if (element.current) observer.observe(element.current);
    return () => observer.disconnect();
  }, []);
  const attributes = {
    ...props,
    ref: element,
    className: `${className} site-reveal${visible ? " is-visible" : ""}`,
    style,
  };
  return children === undefined
    ? createElement(as, attributes)
    : createElement(as, attributes, children);
}

/** Matches the reference's character stagger, scrubbed from top/bottom to bottom/top. */
export function ScrollText({
  children,
  className,
}: {
  children: string;
  className: string;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const node = heading.current;
    if (!node) return;
    const letters = Array.from(
      node.querySelectorAll<HTMLElement>("[data-letter]"),
    );
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let progress = 0;
    let previous = 0;
    const paint = (time: number) => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const target = Math.max(
        0,
        Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)),
      );
      const elapsed = previous ? Math.min(time - previous, 64) : 16;
      previous = time;
      progress += (target - progress) * (1 - Math.exp(-elapsed / 160));
      letters.forEach((letter, index) => {
        const reveal = Math.max(
          0,
          Math.min(1, progress * 2 - index / Math.max(1, letters.length - 1)),
        );
        letter.style.opacity = String(motion.matches ? 1 : 0.5 + reveal * 0.5);
      });
      if (Math.abs(target - progress) > 0.0001)
        frame = requestAnimationFrame(paint);
      else previous = 0;
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const resize = new ResizeObserver(update);
    resize.observe(node);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, [children]);
  return (
    <h3
      ref={heading}
      className={`${className} site-scroll-text`}
      aria-label={children}
    >
      {children.split(/(\s+)/).map((word, index) =>
        /^\s+$/.test(word) ? (
          word
        ) : (
          <span className="site-scroll-word" aria-hidden="true" key={index}>
            {Array.from(word).map((letter, i) => (
              <span data-letter="" key={i}>
                {letter}
              </span>
            ))}
          </span>
        ),
      )}
    </h3>
  );
}

function useMobileCardStack() {
  const deck = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = deck.current;
    if (!node) return;
    const mobile = matchMedia("(max-width: 767px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const cards = Array.from(node.children) as HTMLElement[];
    let frame = 0;
    const paint = () => {
      frame = 0;
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        const top = parseFloat(getComputedStyle(card).top) || 16;
        const progress = mobile.matches && !reduced.matches && next
          ? Math.max(0, Math.min(1, 1 - (next.getBoundingClientRect().top - top) / card.offsetHeight))
          : 0;
        card.style.setProperty("--stack-scale", String(1 - progress * 0.065));
        card.style.setProperty("--stack-brightness", String(1 - progress * 0.24));
      });
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const resize = new ResizeObserver(update);
    cards.forEach(card => resize.observe(card));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    mobile.addEventListener("change", update);
    reduced.addEventListener("change", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mobile.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);
  return deck;
}

export function MobileCardStack({ children }: { children: ReactNode }) {
  const deck = useMobileCardStack();
  return <div ref={deck} className="step-wrapper mobile-card-stack">{children}</div>;
}

export function ServiceDeck({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const deck = useMobileCardStack();
  return (
    <div ref={deck} className="service-wrapper site-services">
      {Children.toArray(children).map((child, index) => {
        if (!isValidElement(child)) return child;
        const element = child as ReactElement<{ className?: string }>;
        return (
          <div
            key={index}
            className={`${element.props.className ?? ""}${active === index ? " is-active" : ""}`}
            tabIndex={0}
            role="group"
            aria-label={`Service ${index + 1}`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (
                event.target === event.currentTarget &&
                (event.key === "Enter" || event.key === " ")
              ) {
                event.preventDefault();
                setActive(index);
              }
            }}
          >
            {element.props &&
              (element as ReactElement<{ children?: ReactNode }>).props
                .children}
          </div>
        );
      })}
    </div>
  );
}

export function AccordionItem({
  className,
  questionClassName,
  panelClassName,
  question,
  children,
}: {
  className: string;
  questionClassName: string;
  panelClassName: string;
  question: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  useEffect(() => {
    const closeOthers = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== id) setOpen(false);
    };
    document.addEventListener("personal-faq-open", closeOthers);
    return () => document.removeEventListener("personal-faq-open", closeOthers);
  }, [id]);
  return (
    <div className={`${className} site-faq${open ? " is-open" : ""}`}>
      <button
        type="button"
        className={questionClassName}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (!open)
            document.dispatchEvent(
              new CustomEvent("personal-faq-open", { detail: id }),
            );
          setOpen((value) => !value);
        }}
      >
        {question}
      </button>
      <div
        id={id}
        className={`${panelClassName} site-faq-panel`}
        inert={!open}
        aria-hidden={!open}
      >
        <div className="site-faq-inner">{children}</div>
      </div>
    </div>
  );
}

export function Carousel({
  className,
  maskClassName,
  leftClassName,
  rightClassName,
  leftIcon,
  rightIcon,
  children,
}: {
  className: string;
  maskClassName: string;
  leftClassName: string;
  rightClassName: string;
  leftIcon: ReactNode;
  rightIcon: ReactNode;
  children: ReactNode;
}) {
  const slides = Children.toArray(children).filter(isValidElement);
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const change = (delta: number) =>
    setActive((index) => (index + delta + slides.length) % slides.length);
  return (
    <div
      className={`${className} site-carousel`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Avaliações de alunos"
    >
      <div
        className={maskClassName}
        onTouchStart={(event) => {
          startX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (startX.current !== null) {
            const distance = event.changedTouches[0].clientX - startX.current;
            if (Math.abs(distance) > 45) change(distance < 0 ? 1 : -1);
            startX.current = null;
          }
        }}
      >
        {slides.map((slide, index) =>
          cloneElement(
            slide as ReactElement<{
              style?: CSSProperties;
              inert?: boolean;
              "aria-hidden"?: boolean;
              role?: string;
              "aria-label"?: string;
            }>,
            {
              style: { transform: `translateX(-${active * 100}%)` },
              inert: index !== active,
              "aria-hidden": index !== active,
              role: "group",
              "aria-label": `${index + 1} de ${slides.length}`,
            },
          ),
        )}
      </div>
      <button
        className={leftClassName}
        type="button"
        aria-label="Avaliação anterior"
        onClick={() => change(-1)}
      >
        {leftIcon}
      </button>
      <button
        className={rightClassName}
        type="button"
        aria-label="Próxima avaliação"
        onClick={() => change(1)}
      >
        {rightIcon}
      </button>
      <span className="site-sr-only" aria-live="polite">
        Avaliação {active + 1} of {slides.length}
      </span>
    </div>
  );
}

/** Keeps the reference's native validation without sending data to a third party. */
export function PreviewForm({
  children,
  className,
  name,
}: {
  children: ReactNode;
  className?: string;
  name: string;
}) {
  const [notice, setNotice] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (event.currentTarget.reportValidity()) setNotice(true);
  }
  return (
    <form className={className} aria-label={name} onSubmit={submit}>
      {children}
      {notice && (
        <p className="site-form-note" role="status">
          Esta demonstração não envia cadastros. Use a seção de contato para conversar sobre seu treino.
        </p>
      )}
    </form>
  );
}
