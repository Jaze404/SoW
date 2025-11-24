'use client'

import { useEffect, useRef } from "react"
import { useLanguage, type LandingTranslations } from "@/contexts/LanguageContext"

const ARTIST_DESTINATION = "/artists"

const setArtistLink = (element: Element | null | undefined) => {
  if (element instanceof HTMLAnchorElement) {
    element.setAttribute("href", ARTIST_DESTINATION)
  }
}

const updateIframeContent = (doc: Document, landing: LandingTranslations) => {
  const { nav, hero, tabs, sections, quickLinks } = landing

  const header = doc.querySelector("header#js-desktop-menu")
  if (header) header.remove()
  const mobileHeader = doc.querySelector("header.is-hidden-desktop.is-visible-mobile")
  if (mobileHeader) mobileHeader.remove()
  const hamburger = doc.querySelector(".mobilemenu_hamburger__Pkb8R")
  if (hamburger) hamburger.remove()
  const menuContainer = doc.querySelector(".menu_container__4yA73")
  if (menuContainer) menuContainer.remove()

  const styleToRemove = Array.from(doc.querySelectorAll("style")).find((styleTag) =>
    styleTag.textContent?.includes("desktopmenu") || styleTag.textContent?.includes("mobilemenu"),
  )
  if (styleToRemove) styleToRemove.remove()

  const navLinks = [
    { selector: 'a[href="locations.html"]', text: nav.events, href: "/events" },
    { selector: 'a[href="being-here.html"]', text: nav.artists, href: ARTIST_DESTINATION },
    { selector: 'a[href="equity-diversity-impact.html"]', text: nav.about, href: "/about" },
    { selector: 'a[href="students.html"]', text: nav.language, href: ARTIST_DESTINATION },
    { selector: 'a[href="how-we-hire.html"]', text: nav.submit, href: ARTIST_DESTINATION },
    { selector: 'a[href="jobs.html"]', text: nav.join, href: ARTIST_DESTINATION },
  ]

  navLinks.forEach(({ selector, text, href }) => {
    doc.querySelectorAll(selector).forEach((el) => {
      if (el instanceof HTMLAnchorElement) {
        el.setAttribute("href", href)
      }
      const targets = el.querySelectorAll("p, span, h2")
      if (targets.length) {
        targets.forEach((node) => {
          node.textContent = text
        })
      } else {
        el.textContent = text
      }
    })
  })

  // Fix hero title text clipping and ensure line break works
  const heroTitleStyle = doc.createElement("style")
  heroTitleStyle.textContent = `
    .herorevealcarousel_heroTitle__5K_5b,
    .herorevealcarousel_heroTitle__5K_5b * {
      overflow: visible !important;
      white-space: normal !important;
      word-wrap: break-word !important;
      text-overflow: clip !important;
      width: 100% !important;
      max-width: 100% !important;
      display: block !important;
    }
    .herorevealcarousel_heroTitle__5K_5b {
      line-height: 1.2 !important;
    }
  `
  doc.head.appendChild(heroTitleStyle)

  const heroTitle = doc.querySelector(".herorevealcarousel_heroTitle__5K_5b")
  if (heroTitle) {
    heroTitle.innerHTML = hero.title
    // Ensure all parent containers don't clip
    let parent: Element | null = heroTitle.parentElement
    let depth = 0
    while (parent && depth < 5) {
      if (parent instanceof HTMLElement) {
        parent.style.overflow = "visible"
        parent.style.width = "100%"
        parent.style.maxWidth = "100%"
      }
      parent = parent.parentElement
      depth++
    }
  }

  const heroCard = doc.querySelector(".herorevealcarousel_backContent__8hN58")
  setArtistLink(heroCard)
  if (heroCard) {
    const heroButton = heroCard.querySelector(".herorevealcarousel_jobApplyBtn__BnZjk")
    if (heroButton) {
      heroButton.textContent = hero.button
      if (heroButton instanceof HTMLButtonElement) {
        heroButton.onclick = () => {
          window.location.href = ARTIST_DESTINATION
        }
      }
    }
    const heroCategory = heroCard.querySelector(".herorevealcarousel_backHeader__idq4u span")
    if (heroCategory) heroCategory.textContent = hero.category
    const heroHeading = heroCard.querySelector(".herorevealcarousel_backHeader__idq4u h2")
    if (heroHeading) heroHeading.textContent = hero.heading
  }

  const tabHeaders = doc.querySelectorAll(".tab_cardHeader__Kl2QP")
  const tabLabels = [tabs.labels.who, tabs.labels.where, tabs.labels.how]
  tabHeaders.forEach((header, index) => {
    const label = header.querySelector("span:first-child")
    if (label) label.textContent = tabLabels[index] ?? ""
    const number = header.querySelector("span:last-child")
    if (number) number.textContent = `0${index + 1}`
  })

  const tabTitles = doc.querySelectorAll(".tab_title__uHN6Y")
  tabTitles.forEach((node, index) => {
    if (tabs.titles[index]) {
      node.textContent = tabs.titles[index]
    }
  })

  const tabDescriptions = doc.querySelectorAll(".tab_textLink__F7sPE .paragraph-3")
  tabDescriptions.forEach((node, index) => {
    if (tabs.descriptions[index]) {
      node.textContent = tabs.descriptions[index]
    }
  })

  const tabLinks = doc.querySelectorAll(".tab_textLink__F7sPE a")
  tabLinks.forEach((link) => setArtistLink(link))

  const locationsTitle = doc.querySelector("h2.bg-color-active span")
  if (locationsTitle) locationsTitle.textContent = sections.locationsTitle
  const locationsDesc = doc.querySelector(".paragraph-2.color-text-subdued")
  if (locationsDesc) locationsDesc.textContent = sections.locationsDescription

  const quickLinkNodes = doc.querySelectorAll(".quicklink_container__XU717")
  quickLinkNodes.forEach((link, index) => {
    setArtistLink(link)
    link.querySelectorAll("p").forEach((p) => {
      if (quickLinks[index]) {
        p.innerHTML = quickLinks[index].text
      }
    })
  })

  const freshContentTitle = doc.querySelector("h2.headline-1.text-center")
  if (freshContentTitle) freshContentTitle.textContent = sections.freshContentTitle
  const quickClicksTitle = doc.querySelector("h2.bg-color-active.headline-1.text-center")
  if (quickClicksTitle) quickClicksTitle.textContent = sections.quickClicksTitle

  doc.querySelectorAll(".links_filled__q5rSN, .links_linkMobileJobs__rnIC6").forEach((link) => setArtistLink(link))
}

export default function Home() {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const { t } = useLanguage()
  const landing = t.landing

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    const handleLoad = () => {
      const doc = iframe.contentDocument
      if (doc) {
        updateIframeContent(doc, landing)
      }
    }

    iframe.addEventListener("load", handleLoad)

    if (iframe.contentDocument?.readyState === "complete" && iframe.contentDocument) {
      updateIframeContent(iframe.contentDocument, landing)
    }

    return () => {
      iframe.removeEventListener("load", handleLoad)
    }
  }, [landing])

  return (
    <div className="w-full h-screen overflow-hidden">
      <iframe
        ref={iframeRef}
        src="/spotify-site/index.html"
        className="w-full h-full border-0"
        title="Konkani Platform"
        style={{ width: "100%", height: "100vh" }}
      />
    </div>
  )
}
