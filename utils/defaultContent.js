import { COVERAGE_LOCATIONS, IDENTIFIERS, SERVICES } from './coverageLocations.js'
import { DEFAULT_CONTACT_FORM_FIELDS } from './contactFormFields.js'
import { textBlocks } from './portableText.js'

const AREAS = COVERAGE_LOCATIONS.map((location) => location.name)

export function getDefaultSiteSettings() {
  return {
    title: 'J Wiltshire Tree Care',
    footerBackgroundColor: 'canopy',
    footerTextColor: 'cream',
    seoTitle: 'Tree Surgeon Fairburn | J Wiltshire Tree Care',
    seoDescription: 'Qualified, insured tree surgeons and arborists based in Fairburn, North Yorkshire. Hedge cutting, tree pruning, tree felling, and garden clearance across Leeds, Harrogate, Wetherby, Tadcaster, and Sherburn in Elmet.',
    facebookShareImage: null,
    favicon: null,
    footerLegal: textBlocks('© J Wiltshire Tree Care Ltd. Company number 12587072. Registered in England and Wales. Registered office: 1 Meadow View, Fairburn, Knottingley, WF11 9JB.', 'legal'),
    mainMenu: {
      title: 'Main',
      items: [
        { _key: 'services', itemType: 'link', text: 'Services', link: { type: 'url', url: '/#services' } },
        { _key: 'coverage', itemType: 'link', text: 'Areas', link: { type: 'url', url: '/#coverage' } },
        { _key: 'contact', itemType: 'link', text: 'Get a quote', isButton: true, link: { type: 'url', url: '/#contact-form' } },
      ],
    },
    footerMenu: {
      title: 'Footer',
      items: [
        { _key: 'services', itemType: 'link', text: 'Services', link: { type: 'url', url: '/#services' } },
        { _key: 'coverage', itemType: 'link', text: 'Coverage', link: { type: 'url', url: '/#coverage' } },
        { _key: 'contact', itemType: 'link', text: 'Contact', link: { type: 'url', url: '/#contact-form' } },
      ],
    },
    business: {
      name: 'J Wiltshire Tree Care',
      legalName: 'J Wiltshire Tree Care Ltd',
      description: 'Qualified and insured tree surgeons and arborists providing tree surgery, hedge cutting, tree felling, and garden clearance from Fairburn, North Yorkshire.',
      telephone: '',
      email: '',
      address: {
        streetAddress: '1 Meadow View',
        addressLocality: 'Fairburn',
        addressRegion: 'North Yorkshire',
        postalCode: 'WF11 9JB',
        addressCountry: 'GB',
      },
      geo: {
        latitude: 53.7448,
        longitude: -1.281,
      },
      areasServed: AREAS,
      services: SERVICES.map((service) => service.title),
      sameAs: [],
      companyNumber: '12587072',
    },
    googleAnalyticsId: '',
    googleTagManagerId: '',
    metaPixelId: '',
    hotjarSiteId: '',
    whatsapp: {
      enabled: false,
      url: '',
      phoneNumber: '',
      message: 'Hello, I would like a tree surgery quote.',
    },
  }
}

export function getDefaultHomePage() {
  return {
    _id: 'home',
    title: 'J Wiltshire Tree Care',
    slug: { current: 'home' },
    pageColor: 'paper',
    pageTextColor: 'canopy',
    seoTitle: 'Tree Surgeon Fairburn, Leeds & Harrogate | J Wiltshire Tree Care',
    seoDescription: 'Local tree surgeon and arborist in Fairburn WF11. Tree pruning, tree removal, hedge cutting, and garden clearance across North Leeds, Harrogate, Knaresborough, Wetherby, Tadcaster, and Sherburn in Elmet.',
    sections: [
      {
        _id: 'hero',
        sectionType: 'hero',
        anchorId: 'top',
        heroEyebrow: 'Tree surgeons · Fairburn, North Yorkshire',
        heroTitle: textBlocks('Qualified tree surgery for gardens across Leeds, Harrogate, and North Yorkshire.', 'hero-title'),
        heroDescription: textBlocks('J Wiltshire Tree Care is a qualified, insured arborist and tree surgeon based in Fairburn (WF11 9JB). We handle hedge cutting, tree pruning, tree felling, planting, and garden clearance — carefully, and in the spaces other crews struggle with.', 'hero-desc'),
        heroIdentifiers: IDENTIFIERS,
        heroLinks: [
          { _key: 'quote', type: 'url', url: '#contact-form', linkTitle: 'Request a quote' },
          { _key: 'areas', type: 'url', url: '#coverage', linkTitle: 'See areas covered' },
        ],
      },
      {
        _id: 'services',
        sectionType: 'services',
        anchorId: 'services',
        borderTop: true,
        servicesTitle: textBlocks('Tree surgery and hedge work, done properly.', 'services-title'),
        servicesIntro: textBlocks('From a single prune in Headingley to hedge removal in Sherburn in Elmet, every job is treated like it is in our own garden. We chip, reuse, and recycle green waste wherever we can, and can help with TPO and conservation area paperwork.', 'services-intro'),
        servicesItems: SERVICES.map((service, index) => ({
          _key: `service-${index}`,
          ...service,
        })),
      },
      {
        _id: 'about',
        sectionType: 'textAndImage',
        anchorId: 'about',
        textAndImageTitle: textBlocks('A local arborist you can actually get hold of.', 'about-title'),
        textAndImageDescription: textBlocks('We are registered on Google for Fairburn, North Yorkshire, and work daily around Wetherby, Boston Spa, Tadcaster, Harrogate, Knaresborough, and North Leeds.\n\nJ Wiltshire Tree Care Ltd is an active limited company (12587072). Work is carried out by a qualified tree surgeon with public liability insurance, and we are used to tight gardens, neighbours, and listed trees.', 'about-desc'),
      },
      {
        _id: 'coverage',
        sectionType: 'coverageMap',
        anchorId: 'coverage',
        borderTop: true,
        coverageTitle: textBlocks('The ground we cover.', 'coverage-title'),
        coverageIntro: textBlocks('Based in Fairburn, we cover a tight ring of towns and Leeds suburbs — from Horsforth and Headingley out to Sherburn in Elmet, and north through Harrogate, Knaresborough, and Boroughbridge.', 'coverage-intro'),
        coverageLocations: COVERAGE_LOCATIONS,
        coverageOutlinePadding: 0.12,
      },
      {
        _id: 'contact',
        sectionType: 'contactForm',
        anchorId: 'contact-form',
        contactFormTitle: textBlocks('Tell us about the tree.', 'contact-title'),
        contactFormSubtitle: 'Share a few details and we will come back to you to arrange a visit.',
        contactFormBackgroundColor: 'cream',
        contactFormTextColor: 'canopy',
        contactFormFields: DEFAULT_CONTACT_FORM_FIELDS,
        contactFormShowRequiredFieldsNote: true,
        contactFormPrivacyNotice: textBlocks('By submitting this form you agree that J Wiltshire Tree Care Ltd may use your details to respond to your enquiry. See our privacy notice in the footer for how we handle your data.', 'privacy'),
      },
      {
        _id: 'cta',
        sectionType: 'cta',
        ctaTitle: textBlocks('Need a tree surgeon near Fairburn?', 'cta-title'),
        ctaDescription: textBlocks('Qualified, insured tree surgery for private gardens across North Yorkshire and North Leeds.', 'cta-desc'),
        ctaBackgroundColor: 'canopy',
        ctaTextColor: 'cream',
        ctaLinks: [
          { _key: 'quote', type: 'url', url: '#contact-form', linkTitle: 'Get a quote' },
        ],
      },
    ],
  }
}
