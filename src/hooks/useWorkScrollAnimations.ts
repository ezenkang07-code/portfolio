import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HERO_ENTRANCE_SELECTORS = [
  '[class*="-hero__title"]',
  '[class*="-hero__subtitle"]',
  '[class*="-hero__actions"]',
  '[class*="-hero__tools"]',
  '[class*="-hero__meta"]',
].join(', ')

const SINGLE_REVEAL_SELECTORS = [
  '[class*="__heading"]',
  '[class*="__label"]',
  '[class*="-naming__text"]',
  '[class*="__caption"]',
  '[class*="__desc"]',
  '[class*="__logo-showcase"]',
  '[class*="-logo-zoom"]',
  '[class*="-package__visual"]',
  '[class*="-detail-showcase__gallery"]',
  '[class*="-mockup"] img',
  '[class*="-service__media"]',
  '[class*="-shala__media"]',
  '[class*="-house__slider"]',
  '[class*="-bottom-cta"]',
].join(', ')

interface StaggerGroupConfig {
  parentSelector: string
  childSelector: string
  y?: number
  scale?: number
  stagger?: number
  ease?: string
}

const STAGGER_GROUPS: StaggerGroupConfig[] = [
  {
    parentSelector: '[class*="__values"]',
    childSelector: ':scope > *',
    y: 24,
    scale: 0.9,
    stagger: 0.08,
    ease: 'back.out(1.4)',
  },
  {
    parentSelector: '[class*="__color-layout"], [class*="__color-swatches"]',
    childSelector: '[class*="__color-swatch"], [class*="__graphic-box"]',
    y: 26,
    scale: 0.95,
    stagger: 0.07,
  },
  {
    parentSelector: '[class*="__typo-list"]',
    childSelector: '[class*="__typo-group"]',
    y: 24,
    stagger: 0.1,
  },
  {
    parentSelector: '[class*="__fleet__grid"]',
    childSelector: ':scope > *',
    y: 30,
    scale: 0.95,
    stagger: 0.09,
  },
  {
    parentSelector: '[class*="__bottle-row"]',
    childSelector: ':scope > *',
    y: 30,
    scale: 0.94,
    stagger: 0.09,
  },
  {
    parentSelector: '[class*="__cellar__cards"]',
    childSelector: ':scope > *',
    y: 28,
    scale: 0.95,
    stagger: 0.09,
  },
  {
    parentSelector: '[class*="__story__copy"]',
    childSelector: ':scope > *',
    y: 22,
    stagger: 0.08,
  },
]

export function useWorkScrollAnimations(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const rootEl = rootRef.current
    if (!rootEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const heroTargets = Array.from(
        rootEl.querySelectorAll<HTMLElement>(HERO_ENTRANCE_SELECTORS),
      )

      if (heroTargets.length > 0) {
        gsap.fromTo(
          heroTargets,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.07,
            delay: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        )
      }

      const animatedSet = new Set<Element>(heroTargets)

      STAGGER_GROUPS.forEach(
        ({
          parentSelector,
          childSelector,
          y = 26,
          scale = 1,
          stagger = 0.08,
          ease = 'power3.out',
        }) => {
          const parents = rootEl.querySelectorAll<HTMLElement>(parentSelector)
          parents.forEach((parent) => {
            const children = Array.from(
              parent.querySelectorAll<HTMLElement>(childSelector),
            )
            if (children.length === 0) return

            children.forEach((child) => animatedSet.add(child))

            gsap.fromTo(
              children,
              { y, scale, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.7,
                stagger,
                ease,
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: parent,
                  start: 'top 86%',
                  once: true,
                },
              },
            )
          })
        },
      )

      const singleTargets = Array.from(
        rootEl.querySelectorAll<HTMLElement>(SINGLE_REVEAL_SELECTORS),
      ).filter((el) => !animatedSet.has(el))

      singleTargets.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })
    }, rootEl)

    ScrollTrigger.refresh()

    return () => {
      ctx.revert()
    }
  }, [rootRef])
}
